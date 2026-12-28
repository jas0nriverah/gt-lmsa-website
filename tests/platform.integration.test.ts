import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { after, before, describe, it } from "node:test";
import { Pool, type PoolClient } from "pg";
import { validateTestDatabaseUrl } from "../scripts/test-database";
import type { EventInput } from "../src/lib/platform-contracts";
import { createPlatform } from "../src/server/platform";
import type { Actor } from "../src/server/validation";

const testDatabaseUrl = process.env.TEST_DATABASE_URL
  ? validateTestDatabaseUrl(process.env.TEST_DATABASE_URL)
  : null;
const skipped = testDatabaseUrl ? false : "Set TEST_DATABASE_URL to a loopback PostgreSQL database ending in _test.";

const officer: Actor = { userId: "platform-test-officer", email: "officer@example.test", emailVerified: true };
const memberA: Actor = { userId: "platform-test-member-a", email: "a@example.test", emailVerified: true };
const memberB: Actor = { userId: "platform-test-member-b", email: "b@example.test", emailVerified: true };
const memberC: Actor = { userId: "platform-test-member-c", email: "c@example.test", emailVerified: true };
const unverified: Actor = { userId: "platform-test-member-a", email: "a@example.test", emailVerified: false };

let adminPool: Pool | undefined;
let platformPool: Pool | undefined;
let schemaName: string | undefined;
let platform: ReturnType<typeof createPlatform>;
let originalApprovalSetting: string | undefined;

function eventInput(options: { capacity?: number | null; dated?: boolean; startsInMinutes?: number } = {}): EventInput {
  const dated = options.dated ?? true;
  const start = new Date(Date.now() + (options.startsInMinutes ?? 30) * 60_000);
  const end = new Date(start.getTime() + 60 * 60_000);
  return {
    title: `Integration event ${randomUUID()}`,
    description: "Synthetic integration test record.",
    location: "Test venue",
    category: "Test",
    timingLabel: "Integration test",
    startsAt: dated ? start.toISOString() : null,
    endsAt: dated ? end.toISOString() : null,
    publicationStatus: "published",
    registrationStatus: dated ? "open" : "closed",
    registrationOpensAt: null,
    registrationClosesAt: null,
    capacity: options.capacity ?? null,
  };
}

function pageQuery(status?: string) {
  return { page: 1, pageSize: 50, ...(status ? { status } : {}) };
}

async function expectPlatformCode(action: Promise<unknown>, code: string): Promise<void> {
  await assert.rejects(action, error => {
    assert.equal((error as { code?: string }).code, code);
    return true;
  });
}

async function seedHistoricalRegistration(
  actor: Actor,
  eventId: string,
  { status = "registered", withTicket = false, expired = false }: {
    status?: "registered" | "cancelled";
    withTicket?: boolean;
    expired?: boolean;
  } = {},
) {
  const id = randomUUID();
  const token = randomBytes(32).toString("base64url");
  const hash = withTicket ? createHash("sha256").update(token).digest("hex") : null;
  const expiresAt = withTicket ? new Date(Date.now() + (expired ? -1 : 60) * 60_000) : null;
  const result = await platformPool!.query(
    `INSERT INTO registrations (id, member_id, event_id, status, ticket_token_hash, ticket_expires_at)
     SELECT $1, id, $2, $3, $4, $5 FROM members WHERE user_id = $6`,
    [id, eventId, status, hash, expiresAt, actor.userId],
  );
  assert.equal(result.rowCount, 1);
  return { id, token };
}

describe("platform PostgreSQL integration", { skip: skipped, concurrency: false }, () => {
  before(async () => {
    if (!testDatabaseUrl) throw new Error("A safe TEST_DATABASE_URL is required.");
    originalApprovalSetting = process.env.MEMBERSHIP_APPROVAL_ENABLED;
    process.env.MEMBERSHIP_APPROVAL_ENABLED = "true";
    adminPool = new Pool({ connectionString: testDatabaseUrl, max: 1 });
    schemaName = `platform_test_${randomUUID().replaceAll("-", "")}`;
    await adminPool.query(`CREATE SCHEMA "${schemaName}"`);
    platformPool = new Pool({
      connectionString: testDatabaseUrl,
      max: 4,
      options: `-c search_path=${schemaName}`,
    });
    await platformPool.query('CREATE TABLE "user" (id text PRIMARY KEY)');
    const migration = await readFile(resolve(process.cwd(), "migrations/001-platform.sql"), "utf8");
    await platformPool.query(migration);
    const securityMigration = await readFile(resolve(process.cwd(), "migrations/002-security-audit.sql"), "utf8");
    await platformPool.query(securityMigration);
    for (const name of ["003-interest-meeting-schedule.sql", "004-hide-unconfirmed-general-body-meeting.sql"]) {
      const sql = await readFile(resolve(process.cwd(), "migrations", name), "utf8");
      await platformPool.query(sql);
    }

    const grants = await platformPool.query<{ count: string }>("SELECT count(*)::text AS count FROM officers");
    assert.equal(Number(grants.rows[0].count), 0, "the migration must not create a first officer");

    await platformPool.query(
      'INSERT INTO "user" (id) VALUES ($1), ($2), ($3), ($4)',
      [officer.userId, memberA.userId, memberB.userId, memberC.userId],
    );
    await platformPool.query("INSERT INTO officers (user_id) VALUES ($1)", [officer.userId]);
    platform = createPlatform(platformPool);
    for (const actor of [memberA, memberB, memberC]) {
      await platformPool.query(
        `INSERT INTO members (id, user_id, name, email, status, interests)
         VALUES ($1, $2, $3, $4, 'active', ARRAY['Mentorship'])`,
        [randomUUID(), actor.userId, `Test member ${actor.userId.slice(-1)}`, actor.email],
      );
    }
  });

  after(async () => {
    await platformPool?.end();
    if (adminPool && schemaName) {
      await adminPool.query(`DROP SCHEMA IF EXISTS "${schemaName}" CASCADE`);
    }
    await adminPool?.end();
    if (originalApprovalSetting === undefined) delete process.env.MEMBERSHIP_APPROVAL_ENABLED;
    else process.env.MEMBERSHIP_APPROVAL_ENABLED = originalApprovalSetting;
  });

  it("seeds the confirmed interest meeting and keeps the unconfirmed first general body meeting hidden", async () => {
    const result = await platformPool!.query<{
      id: string; title: string; location: string; starts_at: Date | null; ends_at: Date | null;
      publication_status: string; registration_status: string;
    }>(
      `SELECT id, title, location, starts_at, ends_at, publication_status, registration_status
         FROM events WHERE id IN ($1, $2) ORDER BY id`,
      ["b978ce11-0e75-4e1d-91cb-5fb6fd327001", "b978ce11-0e75-4e1d-91cb-5fb6fd327002"],
    );
    assert.equal(result.rows.length, 2);
    assert.deepEqual(new Set(result.rows.map(row => row.title)), new Set(["Fall 2026 Interest Meeting", "First General Body Meeting"]));
    const interestMeeting = result.rows.find(row => row.id === "b978ce11-0e75-4e1d-91cb-5fb6fd327001")!;
    assert.equal(interestMeeting.starts_at?.toISOString(), "2026-10-15T22:30:00.000Z");
    assert.equal(interestMeeting.ends_at?.toISOString(), "2026-10-15T23:30:00.000Z");
    assert.equal(interestMeeting.location, "Instructional Center (IC), Room 115");
    assert.equal(interestMeeting.publication_status, "published");
    assert.equal(interestMeeting.registration_status, "closed");
    const generalBodyMeeting = result.rows.find(row => row.id === "b978ce11-0e75-4e1d-91cb-5fb6fd327002")!;
    assert.equal(generalBodyMeeting.starts_at, null);
    assert.equal(generalBodyMeeting.ends_at, null);
    assert.equal(generalBodyMeeting.publication_status, "draft");
    assert.equal(generalBodyMeeting.registration_status, "closed");
  });

  it("preflights officer eligibility before waiting on an event row lock", async () => {
    const event = await platform.createEvent(officer, eventInput());
    const preflightPool = new Pool({
      connectionString: testDatabaseUrl!,
      max: 3,
      options: `-c search_path=${schemaName} -c statement_timeout=750`,
    });
    let lockClient: PoolClient | undefined;
    try {
      const preflightPlatform = createPlatform(preflightPool);
      lockClient = await platformPool!.connect();
      await lockClient.query("BEGIN");
      await lockClient.query("SELECT id FROM events WHERE id = $1 FOR UPDATE", [event.id]);

      await expectPlatformCode(preflightPlatform.updateEvent(memberB, event.id, eventInput(), event.version), "FORBIDDEN");
      await expectPlatformCode(
        preflightPlatform.checkIn(memberB, event.id, { registrationId: randomUUID() }),
        "FORBIDDEN",
      );
    } finally {
      if (lockClient) {
        await lockClient.query("ROLLBACK").catch(() => undefined);
        lockClient.release();
      }
      await preflightPool.end();
    }
  });

  it("serializes competing event edits by expected version and preserves no-op versions", async () => {
    const input = eventInput();
    const event = await platform.createEvent(officer, input);
    assert.equal(event.version, 1);

    const unchanged = await platform.updateEvent(officer, event.id, input, event.version);
    assert.equal(unchanged.version, event.version);
    await expectPlatformCode(platform.updateEvent(officer, event.id, input, 0), "INVALID_INPUT");

    const edits = [
      { ...input, title: `${input.title} first edit` },
      { ...input, title: `${input.title} competing edit` },
    ];
    const race = await Promise.allSettled(edits.map(edit => platform.updateEvent(officer, event.id, edit, event.version)));
    assert.equal(race.filter(result => result.status === "fulfilled").length, 1);
    const rejected = race.find(result => result.status === "rejected");
    assert.ok(rejected && rejected.status === "rejected");
    assert.equal((rejected.reason as { code?: string }).code, "STALE_EVENT");

    const current = await platform.getEvent(event.id, officer);
    assert.equal(current.version, event.version + 1);
    await expectPlatformCode(platform.updateEvent(officer, event.id, input, event.version), "STALE_EVENT");
    const auditCount = await platformPool!.query<{ count: string }>(
      "SELECT count(*)::text AS count FROM officer_audit WHERE action = 'event.updated' AND target_id = $1",
      [event.id],
    );
    assert.equal(Number(auditCount.rows[0].count), 1);
  });

  it("allows an independent registration close time without an opening time", async () => {
    const event = await platform.createEvent(officer, {
      ...eventInput({ dated: false }),
      registrationClosesAt: new Date(Date.now() + 60 * 60_000).toISOString(),
    });
    assert.equal(event.registrationClosesAt !== null, true);
    assert.equal(event.registrationOpensAt, null);
    assert.equal(event.registrationStatus, "closed");
  });

  it("preserves historical registrations when editing event capacity and timing", async () => {
    const input = eventInput({ capacity: 3 });
    const event = await platform.createEvent(officer, input);
    const first = await seedHistoricalRegistration(memberA, event.id, { withTicket: true });
    await seedHistoricalRegistration(memberB, event.id);
    const cancelled = await seedHistoricalRegistration(memberC, event.id, { status: "cancelled" });

    await expectPlatformCode(
      platform.updateEvent(officer, event.id, { ...input, capacity: 1 }, event.version),
      "CAPACITY_BELOW_REGISTRATIONS",
    );
    const original = await platform.getEvent(event.id, officer);
    assert.equal(original.capacity, 3);
    assert.equal(original.version, event.version);
    assert.equal(original.registeredCount, 2);

    const updated = await platform.updateEvent(officer, event.id, {
      ...input, capacity: 2, startsAt: new Date(Date.now() + 15 * 60_000).toISOString(),
    }, event.version);
    assert.equal(updated.version, event.version + 1);
    assert.equal(updated.registeredCount, 2);
    const registered = await platform.registrations(officer, event.id, pageQuery("registered"));
    assert.equal(registered.total, 2);
    assert.ok(registered.items.some(registration => registration.id === first.id));
    const cancellations = await platform.registrations(officer, event.id, pageQuery("cancelled"));
    assert.deepEqual(cancellations.items.map(registration => registration.id), [cancelled.id]);
    await expectPlatformCode(platform.checkIn(officer, event.id, { token: first.token }), "INVALID_TICKET");
    assert.ok((await platform.checkIn(officer, event.id, { registrationId: first.id })).checkedInAt);
  });

  it("serializes duplicate ticket scans and retains the original check-in record", async () => {
    const event = await platform.createEvent(officer, eventInput({ startsInMinutes: 30 }));
    const ticket = await seedHistoricalRegistration(memberA, event.id, { withTicket: true });

    const scans = await Promise.all([
      platform.checkIn(officer, event.id, { token: ticket.token }),
      platform.checkIn(officer, event.id, { token: ticket.token }),
    ]);
    assert.ok(scans[0].checkedInAt);
    assert.equal(scans[0].checkedInAt, scans[1].checkedInAt);
    const attendance = await platformPool!.query<{ count: string; officer_user_id: string }>(
      `SELECT count(*)::text AS count, min(a.officer_user_id) AS officer_user_id
         FROM attendance a WHERE a.registration_id = $1 GROUP BY a.registration_id`,
      [ticket.id],
    );
    assert.equal(Number(attendance.rows[0].count), 1);
    assert.equal(attendance.rows[0].officer_user_id, officer.userId);
    const audit = await platformPool!.query<{ count: string }>(
      "SELECT count(*)::text AS count FROM officer_audit WHERE action = 'attendance.recorded' AND target_id = $1",
      [ticket.id],
    );
    assert.equal(Number(audit.rows[0].count), 1, "parallel duplicate scans record only the first attendance audit");
  });

  it("enforces private attendance access and rejects invalid historical registration records", async () => {
    await expectPlatformCode(platform.listMembers(unverified, pageQuery()), "UNVERIFIED");
    await expectPlatformCode(platform.listMembers(memberA, pageQuery()), "FORBIDDEN");

    const event = await platform.createEvent(officer, eventInput());
    const ticket = await seedHistoricalRegistration(memberA, event.id, { withTicket: true });
    await expectPlatformCode(platform.registrations(memberA, event.id, pageQuery()), "FORBIDDEN");
    await expectPlatformCode(platform.exportAttendance(memberA, event.id), "FORBIDDEN");
    await expectPlatformCode(platform.checkIn(officer, event.id, { token: "unknown-ticket-token" }), "INVALID_TICKET");

    const otherEvent = await platform.createEvent(officer, eventInput());
    await expectPlatformCode(platform.checkIn(officer, otherEvent.id, { token: ticket.token }), "INVALID_TICKET");
    await expectPlatformCode(platform.checkIn(officer, otherEvent.id, { registrationId: ticket.id }), "INVALID_TICKET");
    assert.ok((await platform.checkIn(officer, event.id, { token: ticket.token })).checkedInAt);

    const cancelled = await seedHistoricalRegistration(memberB, event.id, { status: "cancelled", withTicket: true });
    await expectPlatformCode(platform.checkIn(officer, event.id, { token: cancelled.token }), "INVALID_TICKET");
    await expectPlatformCode(platform.checkIn(officer, event.id, { registrationId: cancelled.id }), "INVALID_TICKET");

    const expired = await seedHistoricalRegistration(memberC, event.id, { withTicket: true, expired: true });
    await expectPlatformCode(platform.checkIn(officer, event.id, { token: expired.token }), "INVALID_TICKET");

    const farFutureEvent = await platform.createEvent(officer, eventInput({ startsInMinutes: 120 }));
    const farFuture = await seedHistoricalRegistration(memberB, farFutureEvent.id, { withTicket: true });
    await expectPlatformCode(platform.checkIn(officer, farFutureEvent.id, { token: farFuture.token }), "CHECKIN_CLOSED");

    const undated = await platform.createEvent(officer, eventInput({ dated: false }));
    await expectPlatformCode(
      platform.checkIn(officer, undated.id, { registrationId: randomUUID() }),
      "EVENT_TIME_UNCONFIRMED",
    );

    const cancelledEvent = await platform.createEvent(officer, {
      ...eventInput(), publicationStatus: "cancelled", registrationStatus: "closed",
    });
    await expectPlatformCode(
      platform.checkIn(officer, cancelledEvent.id, { registrationId: randomUUID() }),
      "EVENT_UNAVAILABLE",
    );
    await expectPlatformCode(platform.getEvent(randomUUID()), "NOT_FOUND");
  });

  it("reports zero attendance safely and excludes cancelled registrations from attendance rates", async () => {
    const zeroEvent = await platform.createEvent(officer, eventInput());
    const measuredEvent = await platform.createEvent(officer, eventInput({ capacity: 5 }));
    await seedHistoricalRegistration(memberA, measuredEvent.id, { status: "cancelled" });
    const attended = await seedHistoricalRegistration(memberB, measuredEvent.id);
    await seedHistoricalRegistration(memberC, measuredEvent.id, { status: "cancelled" });
    await platform.checkIn(officer, measuredEvent.id, { registrationId: attended.id });

    const analytics = await platform.analytics(officer);
    const zero = analytics.events.find(event => event.id === zeroEvent.id);
    const measured = analytics.events.find(event => event.id === measuredEvent.id);
    assert.deepEqual(zero && [zero.registered, zero.attended, zero.attendanceRate], [0, 0, 0]);
    assert.deepEqual(measured && [measured.registered, measured.attended, measured.attendanceRate], [1, 1, 100]);
    assert.equal((await platform.getEvent(measuredEvent.id, officer)).attendanceCount, 1);
  });

  it("groups member growth by the chapter month across a UTC month boundary", async () => {
    const userId = `analytics-boundary-${randomUUID()}`;
    const fixture = await platformPool!.query<{
      created_at: Date;
      expected_month: string;
      current_month: string;
    }>(
      `WITH boundary AS (
         SELECT ((date_trunc('month', CURRENT_TIMESTAMP AT TIME ZONE 'America/New_York') + interval '30 minutes')
                  AT TIME ZONE 'UTC') AS created_at
       )
       SELECT created_at,
              to_char(date_trunc('month', created_at AT TIME ZONE 'America/New_York'), 'YYYY-MM') AS expected_month,
              to_char(date_trunc('month', CURRENT_TIMESTAMP AT TIME ZONE 'America/New_York'), 'YYYY-MM') AS current_month
         FROM boundary`,
    );
    const { created_at: createdAt, expected_month: expectedMonth, current_month: currentMonth } = fixture.rows[0];
    assert.notEqual(expectedMonth, currentMonth, "00:30 UTC on the first belongs to the prior New York month");

    const before = await platform.analytics(officer);
    const previousBucketBefore = before.growth.find(bucket => bucket.month === expectedMonth)?.count ?? 0;
    const currentBucketBefore = before.growth.find(bucket => bucket.month === currentMonth)?.count ?? 0;
    await platformPool!.query('INSERT INTO "user" (id) VALUES ($1)', [userId]);
    await platformPool!.query(
      `INSERT INTO members (id, user_id, name, email, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $5)`,
      [randomUUID(), userId, `Boundary fixture ${userId}`, `${userId}@example.test`, createdAt],
    );

    const after = await platform.analytics(officer);
    assert.equal(after.growth.find(bucket => bucket.month === expectedMonth)?.count, previousBucketBefore + 1);
    assert.equal(after.growth.find(bucket => bucket.month === currentMonth)?.count, currentBucketBefore);
  });

  it("restricts audit history, bounds its pages, filters by action, and skips no-op audits", async () => {
    await expectPlatformCode(platform.listAudit(memberA, { page: 1, pageSize: 10 }), "FORBIDDEN");
    await expectPlatformCode(platform.listAudit(officer, { page: 1, pageSize: 51 }), "INVALID_INPUT");
    await expectPlatformCode(
      platform.listAudit(officer, { page: 1, pageSize: 10, action: "not-an-action" as never }),
      "INVALID_INPUT",
    );

    const requestId = randomUUID();
    const correlatedEvent = await platform.createEvent({ ...officer, requestId }, eventInput());
    const fallbackEvent = await platform.createEvent(officer, eventInput());
    const correlated = await platformPool!.query<{ request_id: string; details: Record<string, unknown> }>(
      "SELECT request_id, details FROM officer_audit WHERE action = 'event.created' AND target_id = $1",
      [correlatedEvent.id],
    );
    assert.equal(correlated.rows[0].request_id, requestId);
    assert.deepEqual(correlated.rows[0].details, {
      version: 1,
      publicationStatus: correlatedEvent.publicationStatus,
      registrationStatus: correlatedEvent.registrationStatus,
    });
    const fallbackAudit = await platformPool!.query<{ request_id: string }>(
      "SELECT request_id FROM officer_audit WHERE action = 'event.created' AND target_id = $1",
      [fallbackEvent.id],
    );
    assert.match(fallbackAudit.rows[0].request_id, /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);

    const pageOne = await platform.listAudit(officer, { page: 1, pageSize: 1, action: "event.created" });
    const pageTwo = await platform.listAudit(officer, { page: 2, pageSize: 1, action: "event.created" });
    assert.equal(pageOne.items.length, 1);
    assert.equal(pageOne.pageSize, 1);
    assert.ok(pageOne.total >= 2);
    assert.equal(pageTwo.items.length, 1);
    assert.notEqual(pageOne.items[0].id, pageTwo.items[0].id);
    assert.equal(pageOne.items[0].action, "event.created");

    const member = await platformPool!.query<{ id: string }>("SELECT id FROM members WHERE user_id = $1", [memberA.userId]);
    const before = await platform.listAudit(officer, { page: 1, pageSize: 1, action: "member.status_changed" });
    await platform.setMemberStatus(officer, member.rows[0].id, "active");
    const after = await platform.listAudit(officer, { page: 1, pageSize: 1, action: "member.status_changed" });
    assert.equal(after.total, before.total, "setting the existing status is not a status change");
    await platform.setMemberStatus(officer, member.rows[0].id, "suspended");
    const changedStatus = await platformPool!.query<{ details: Record<string, unknown> }>(
      `SELECT details FROM officer_audit
        WHERE action = 'member.status_changed' AND target_id = $1
        ORDER BY created_at DESC, id DESC LIMIT 1`,
      [member.rows[0].id],
    );
    assert.deepEqual(changedStatus.rows[0].details, { previousStatus: "active", status: "suspended" });
    await platform.setMemberStatus(officer, member.rows[0].id, "active");
  });

  it("keeps event text, member details, email addresses, and tickets out of audit metadata", async () => {
    const marker = randomUUID();
    const privateTitle = `private-title-${marker}`;
    const privateDescription = `private-description-${marker}`;
    const privateName = `private-name-${marker}`;
    const privateEmail = `private-${marker}@example.test`;
    const input = {
      ...eventInput(),
      title: privateTitle,
      description: privateDescription,
    };
    const event = await platform.createEvent(officer, input);
    const registration = await seedHistoricalRegistration(memberC, event.id, { withTicket: true });
    await platformPool!.query(
      "UPDATE members SET name = $1, email = $2 WHERE user_id = $3",
      [privateName, privateEmail, memberC.userId],
    );
    await platform.checkIn(officer, event.id, { token: registration.token });
    const csv = await platform.exportAttendance(officer, event.id);
    assert.ok(csv.includes(privateName));
    assert.ok(csv.includes(privateEmail));

    const rows = await platformPool!.query(
      `SELECT actor_user_id, action, target_id, request_id, details::text AS details
         FROM officer_audit WHERE target_id IN ($1, $2)`,
      [event.id, registration.id],
    );
    const serializedAudit = JSON.stringify(rows.rows);
    for (const privateValue of [privateTitle, privateDescription, privateName, privateEmail, registration.token]) {
      assert.ok(!serializedAudit.includes(privateValue), `audit must not contain ${privateValue}`);
    }
    assert.deepEqual(new Set(rows.rows.map(row => row.action)), new Set([
      "event.created", "attendance.recorded", "attendance.exported",
    ]));
  });

  it("rolls an event edit back when its audit insert fails", async () => {
    const input = eventInput();
    const event = await platform.createEvent(officer, input);
    await platformPool!.query(`
      CREATE FUNCTION reject_event_update_audit() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN
        IF NEW.action = 'event.updated' THEN
          RAISE EXCEPTION 'synthetic audit failure' USING ERRCODE = 'P0001';
        END IF;
        RETURN NEW;
      END $$;
    `);
    await platformPool!.query(`
      CREATE TRIGGER reject_event_update_audit_trigger
      BEFORE INSERT ON officer_audit FOR EACH ROW EXECUTE FUNCTION reject_event_update_audit()
    `);
    try {
      await assert.rejects(platform.updateEvent(
        officer,
        event.id,
        { ...input, title: `${input.title} should roll back` },
        event.version,
      ));
      const afterFailure = await platform.getEvent(event.id, officer);
      assert.equal(afterFailure.title, event.title);
      assert.equal(afterFailure.version, event.version);
      const audits = await platformPool!.query<{ count: string }>(
        "SELECT count(*)::text AS count FROM officer_audit WHERE action = 'event.updated' AND target_id = $1",
        [event.id],
      );
      assert.equal(Number(audits.rows[0].count), 0);
    } finally {
      await platformPool!.query("DROP TRIGGER IF EXISTS reject_event_update_audit_trigger ON officer_audit");
      await platformPool!.query("DROP FUNCTION IF EXISTS reject_event_update_audit()");
    }
  });

  it("exports quoted CSV and neutralizes formula-leading member data", async () => {
    const event = await platform.createEvent(officer, eventInput());
    await seedHistoricalRegistration(memberC, event.id);
    await platformPool!.query(
      "UPDATE members SET name = $1 WHERE user_id = $2",
      [" \t=2+2, Test", memberC.userId],
    );
    const csv = await platform.exportAttendance(officer, event.id);
    assert.ok(csv.startsWith('"registration_id","event_id","event_title"'));
    assert.ok(csv.includes("\"' \t=2+2, Test\""));
    assert.doesNotMatch(csv, /ticket_token_hash|ticket_expires_at|token/i);
  });

  it("shows drafts only to officers", async () => {
    const draft = await platform.createEvent(officer, {
      ...eventInput(), publicationStatus: "draft", registrationStatus: "closed",
    });
    const publicEvents = await platform.listEvents(pageQuery());
    assert.ok(!publicEvents.items.some(event => event.id === draft.id));
    const officerEvents = await platform.listEvents(pageQuery(), officer);
    assert.ok(officerEvents.items.some(event => event.id === draft.id));
    await expectPlatformCode(platform.getEvent(draft.id), "NOT_FOUND");
    const officerDraft = await platform.getEvent(draft.id, officer);
    assert.equal(officerDraft.version, draft.version);
    assert.equal(officerDraft.attendanceCount, 0);
    await expectPlatformCode(platform.getEvent(draft.id, memberA), "FORBIDDEN");
    await expectPlatformCode(platform.getEvent(draft.id, unverified), "UNVERIFIED");
  });
});
