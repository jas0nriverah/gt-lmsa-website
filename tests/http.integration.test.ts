import test from "node:test";
import assert from "node:assert/strict";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { serializeSignedCookie } from "better-call";
import { getMigrations } from "better-auth/db/migration";
import { Pool } from "pg";
import { validateTestDatabaseUrl } from "../scripts/test-database";

test("officer Google OAuth, legacy session denial, public events, and officer HTTP operations", { skip: !process.env.TEST_DATABASE_URL }, async (t) => {
  const connectionString = validateTestDatabaseUrl(process.env.TEST_DATABASE_URL);
  process.env.DATABASE_URL = connectionString;
  process.env.BETTER_AUTH_URL = "http://localhost:3000";
  process.env.BETTER_AUTH_SECRET = randomBytes(48).toString("base64url");
  process.env.GOOGLE_CLIENT_ID = "synthetic-test-client";
  process.env.GOOGLE_CLIENT_SECRET = "synthetic-test-secret";
  process.env.MEMBERSHIP_APPROVAL_ENABLED = "true";
  const pool = new Pool({ connectionString });
  const { getPool } = await import("../src/server/db");
  const { getAuth } = await import("../src/server/auth");
  const routes = await import("../src/app/api/platform/[...path]/route");
  const authRoutes = await import("../src/app/api/auth/[...all]/route");
  const userIds: string[] = [];
  const oauthStates: string[] = [];
  const authRateKeys = new Set<string>();
  const authIps = new Map<string, string>();
  const network = randomBytes(5).toString("hex");
  const freshEmail = `${randomUUID()}@example.test`;
  let eventId: string | undefined;
  async function identity(verified = true, expired = false) {
    const id = randomUUID(), token = randomBytes(32).toString("hex"); userIds.push(id);
    const email = `${id}@example.test`;
    const subject = `google-${id}`;
    await pool.query('INSERT INTO "user" (id,name,email,"emailVerified","createdAt","updatedAt") VALUES($1,$2,$3,$4,now(),now())', [id,"Synthetic HTTP member",email,verified]);
    await pool.query('INSERT INTO "account" (id,"providerId","accountId","userId") VALUES ($1,\'google\',$2,$3)', [randomUUID(), subject, id]);
    await pool.query('INSERT INTO "session" (id,token,"userId","expiresAt","createdAt","updatedAt") VALUES($1,$2,$3,$4,now(),now())', [randomUUID(),token,id,new Date(Date.now()+(expired ? -60000 : 3600000))]);
    const cookie = (await serializeSignedCookie("better-auth.session_token", token, process.env.BETTER_AUTH_SECRET!, { httpOnly:true, path:"/", sameSite:"lax" })).split(";")[0];
    return { id, cookie, email, subject };
  }
  async function request(path: string, method: "GET"|"POST"|"PATCH"|"DELETE" = "GET", cookie = "", payload?: unknown, origin = process.env.BETTER_AUTH_URL!) {
    const headers = new Headers({ origin, cookie });
    if (payload !== undefined) headers.set("Content-Type", "application/json");
    return routes[method](new Request(`${process.env.BETTER_AUTH_URL}/api/platform/${path}`, { method, headers, body: payload === undefined ? undefined : JSON.stringify(payload) }), { params: Promise.resolve({ path: path.split("?")[0].split("/") }) });
  }
  async function data(response: Response, expected = 200) { assert.equal(response.status, expected, await response.clone().text()); assert.match(response.headers.get("cache-control")!, /no-store/); return (await response.json()).data; }
  function authRequest(subject: string, path: string, payload?: unknown, cookie = "") {
    let ip = authIps.get(subject);
    if (!ip) {
      // Better Auth groups IPv6 addresses by /64. Give each synthetic identity a separate prefix.
      const identityPrefix = (authIps.size + 1).toString(16).padStart(4, "0");
      ip = `fd${network.slice(0, 2)}:${network.slice(2, 6)}:${network.slice(6)}:${identityPrefix}:0000:0000:0000:0000`;
      authIps.set(subject, ip);
    }
    authRateKeys.add(`${ip}|/${path.split("?", 1)[0]}`);
    const method = payload === undefined ? "GET" : "POST";
    const origin = process.env.BETTER_AUTH_URL!;
    return authRoutes[method](new Request(`${origin}/api/auth/${path}`, {
      method,
      headers: { cookie, origin, "content-type": "application/json", "x-forwarded-for": ip },
      body: payload === undefined ? undefined : JSON.stringify(payload),
    }));
  }
  async function googleCallback(subject: string, requestSignUp = false) {
    const start = await authRequest(subject, "sign-in/social", { provider: "google", callbackURL: "/officer", requestSignUp });
    assert.equal(start.status, 200, await start.clone().text());
    const authUrl = new URL((await start.json()).url);
    assert.equal(authUrl.hostname, "accounts.google.com");
    const state = authUrl.searchParams.get("state");
    assert.ok(state);
    oauthStates.push(state);
    const cookies = start.headers.getSetCookie().map(value => value.split(";", 1)[0]).join("; ");
    assert.ok(cookies);
    return authRequest(subject, `callback/google?code=synthetic-code&state=${encodeURIComponent(state)}`, undefined, cookies);
  }
  function assertOAuthDenied(response: Response, code: string) {
    assert.equal(response.status, 302);
    const redirect = new URL(response.headers.get("location")!, process.env.BETTER_AUTH_URL);
    assert.equal(redirect.pathname, "/officer");
    assert.equal(redirect.searchParams.get("error"), code);
    assert.ok(response.headers.getSetCookie().every(value => !value.startsWith("better-auth.session_token=")));
  }
  try {
    const migration = await getMigrations(getAuth().options);
    assert.deepEqual(migration.toBeCreated, [], "Auth tables are complete");
    assert.deepEqual(migration.toBeAdded, [], "Auth columns are complete");
    assert.deepEqual(migration.schemaProblems, [], "Auth schema is compatible");
    const member = await identity(), officer = await identity(), unverified = await identity(false), expired = await identity(true,true);
    await pool.query("INSERT INTO officers(user_id) VALUES($1),($2),($3)", [officer.id, unverified.id, expired.id]);
    assert.equal((await request("officer/session")).status, 401);
    assert.equal((await request("officer/session", "GET", unverified.cookie)).status, 401);
    assert.equal((await request("officer/session", "GET", expired.cookie)).status, 401);
    assert.equal((await request("officer/session", "GET", officer.cookie + "tampered")).status, 401);
    assert.equal((await request("officer/session", "GET", member.cookie)).status, 403);
    assert.equal((await authRequest(member.subject, "get-session", undefined, member.cookie)).status, 404);
    assert.equal((await authRequest(member.subject, "update-user", { name: "changed" }, member.cookie)).status, 404);
    assert.equal((await authRequest(freshEmail, "sign-up/email", { email: freshEmail })).status, 404);

    const google = (await getAuth().$context).socialProviders.find(provider => provider.id === "google");
    assert.ok(google);
    let googleProfile = { sub: `google-${randomUUID()}`, email: freshEmail, email_verified: true };
    t.mock.method(google, "validateAuthorizationCode", async () => ({ accessToken: "synthetic-provider-token" }));
    t.mock.method(google, "getUserInfo", async () => ({
      user: { name: "Synthetic Google user", email: googleProfile.email, emailVerified: googleProfile.email_verified },
      data: googleProfile,
    }));
    assertOAuthDenied(await googleCallback(googleProfile.sub, true), "signup_disabled");
    const freshUser = await pool.query('SELECT id FROM "user" WHERE email = $1', [freshEmail]);
    assert.equal(freshUser.rowCount, 0);

    googleProfile = { sub: member.subject, email: member.email, email_verified: true };
    assertOAuthDenied(await googleCallback(googleProfile.sub), "officer_access_required");
    const memberSessions = await pool.query('SELECT id FROM "session" WHERE "userId" = $1', [member.id]);
    assert.equal(memberSessions.rowCount, 1, "Only the pre-existing member session remains");
    const memberAccount = await pool.query('SELECT "accessToken" FROM "account" WHERE "userId" = $1', [member.id]);
    assert.equal(memberAccount.rows[0].accessToken, null);

    googleProfile = { sub: `unlinked-${officer.subject}`, email: officer.email, email_verified: true };
    assertOAuthDenied(await googleCallback(googleProfile.sub), "account_not_linked");
    googleProfile = { sub: officer.subject, email: officer.email, email_verified: false };
    assertOAuthDenied(await googleCallback(googleProfile.sub), "officer_access_required");
    googleProfile = { ...googleProfile, email_verified: true };
    const signedIn = await googleCallback(googleProfile.sub);
    assert.equal(signedIn.status, 302);
    assert.equal(signedIn.headers.get("location"), "/officer");
    const officerCookie = signedIn.headers.getSetCookie()
      .find(value => value.startsWith("better-auth.session_token="))?.split(";", 1)[0];
    assert.ok(officerCookie);
    assert.notEqual(officerCookie, officer.cookie);
    assert.deepEqual(await data(await request("officer/session", "GET", officerCookie)), { membershipApprovalEnabled: true });

    const profile = { id: randomUUID(), name: "Historical HTTP member", email: member.email };
    await pool.query(
      "INSERT INTO members (id, user_id, name, email, academic_year, major, interests) VALUES ($1, $2, $3, $4, 'First year', 'Biology', ARRAY['Mentorship'])",
      [profile.id, member.id, profile.name, profile.email],
    );
    assert.equal((await request("officer/members","GET",member.cookie)).status,403);
    assert.equal((await request("officer/analytics","GET",member.cookie)).status,403);
    assert.equal((await request(`officer/members/${profile.id}/status`,"PATCH",member.cookie,{status:"active"})).status,403);
    assert.equal((await request(`officer/members/${profile.id}/status`, "PATCH", officerCookie, { status: "active" }, "https://attacker.example")).status, 403);
    assert.equal((await request(`officer/members/${profile.id}/status`, "PATCH", officerCookie, { status: "active", email: freshEmail })).status, 400);
    const approved = await data(await request(`officer/members/${profile.id}/status`,"PATCH",officerCookie,{status:"active"}));
    assert.equal(approved.status, "active");
    assert.equal(approved.email, profile.email);
    const eventInput = {title:"Synthetic HTTP event",description:"Local test only",location:"Test venue",category:"Testing",timingLabel:"",startsAt:new Date(Date.now()+30*60000).toISOString(),endsAt:new Date(Date.now()+90*60000).toISOString(),registrationOpensAt:null,registrationClosesAt:null,publicationStatus:"published",registrationStatus:"open",capacity:1};
    const event = await data(await request("officer/events","POST",officerCookie,eventInput),201); eventId=event.id;
    const registrationId = randomUUID();
    const ticketToken = randomBytes(32).toString("base64url");
    await pool.query(
      `INSERT INTO registrations (id, member_id, event_id, ticket_token_hash, ticket_expires_at)
       VALUES ($1, $2, $3, $4, now() + interval '2 hours')`,
      [registrationId, profile.id, eventId, createHash("sha256").update(ticketToken).digest("hex")],
    );
    const readProfiles = () => pool.query("SELECT * FROM members WHERE user_id = ANY($1::text[]) ORDER BY id", [userIds]);
    const readRegistrations = () => pool.query("SELECT * FROM registrations WHERE event_id = $1 ORDER BY id", [eventId]);
    const originalProfiles = (await readProfiles()).rows;
    const originalRegistrations = (await readRegistrations()).rows;
    const profileInput = { name: "Unauthorized edit", academicYear: "", major: "", interests: [] };
    for (const cookie of ["", member.cookie, officerCookie]) {
      assert.equal((await request("me", "GET", cookie)).status, 404);
      assert.equal((await request("me/registrations", "GET", cookie)).status, 404);
      assert.equal((await request("me", "POST", cookie, profileInput)).status, 404);
      assert.equal((await request("me", "PATCH", cookie, profileInput)).status, 404);
      assert.equal((await request(`events/${eventId}/rsvp`, "POST", cookie, {})).status, 404);
      assert.equal((await request(`events/${eventId}/rsvp`, "DELETE", cookie)).status, 404);
      assert.equal((await request(`events/${eventId}/ticket`, "POST", cookie, {})).status, 404);
    }
    assert.deepEqual((await readProfiles()).rows, originalProfiles);
    assert.deepEqual((await readRegistrations()).rows, originalRegistrations);

    const roster = await data(await request(`officer/events/${eventId}/registrations`, "GET", officerCookie));
    assert.equal(roster.total, 1);
    assert.equal(roster.items[0].id, registrationId);
    assert.deepEqual(roster.items[0].member, { name: profile.name, email: profile.email });
    const publicEvent = await data(await request(`events/${eventId}`));
    assert.equal(publicEvent.registeredCount, 1);
    assert.deepEqual(Object.keys(publicEvent).sort(), [
      "id", "title", "description", "location", "category", "timingLabel", "startsAt", "endsAt",
      "publicationStatus", "registrationStatus", "registrationOpensAt", "registrationClosesAt",
      "capacity", "registeredCount", "version",
    ].sort(), "Anonymous event responses expose only the public event contract");
    const publicPage = await data(await request(`events?q=${encodeURIComponent(eventInput.title)}`));
    assert.ok(publicPage.items.some((item: { id: string }) => item.id === eventId));
    const publicText = JSON.stringify(publicPage);
    for (const privateValue of [profile.name, profile.email, profile.id, member.id, registrationId, ticketToken]) {
      assert.ok(!publicText.includes(privateValue), "Public listings must not contain attendee identity or tickets");
    }
    assert.equal((await request(`officer/events/${eventId}/registrations`)).status, 401);
    assert.equal((await request("officer/audit", "GET", member.cookie)).status, 403);
    assert.equal((await request("officer/audit")).status, 401);
    const updateResponse = await request(`officer/events/${eventId}`, "PATCH", officer.cookie, { ...eventInput, location: "Updated synthetic venue", expectedVersion: event.version });
    const updated = await data(updateResponse);
    assert.equal(updated.version, event.version + 1);
    const stale = await request(`officer/events/${eventId}`, "PATCH", officer.cookie, { ...eventInput, expectedVersion: event.version });
    assert.equal(stale.status, 409);
    assert.equal((await stale.json()).error.code, "STALE_EVENT");
    assert.equal((await request(`officer/events/${eventId}`, "PATCH", officer.cookie, eventInput)).status, 400);
    assert.equal((await request("officer/audit?action=unknown", "GET", officer.cookie)).status, 400);
    const audit = await data(await request("officer/audit?action=event.updated", "GET", officer.cookie));
    const change = audit.items.find((entry: { targetId: string }) => entry.targetId === eventId);
    assert.ok(change);
    assert.equal(change.requestId, updateResponse.headers.get("x-request-id"), "Audit correlation comes from the server-generated request ID");
    assert.equal(change.actorUserId, officer.id);
    const auditText = JSON.stringify(audit);
    for (const privateValue of [profile.name, profile.email, ticketToken, eventInput.description, eventInput.title]) {
      assert.ok(!auditText.includes(privateValue), "Audit records must omit free-text PII and ticket material");
    }
    assert.equal((await request(`officer/events/${eventId}/check-in`,"POST",member.cookie,{token:ticketToken})).status,403);
    const checkin = await data(await request(`officer/events/${eventId}/check-in`,"POST",officerCookie,{token:ticketToken})); assert.ok(checkin.checkedInAt);
    const repeated = await data(await request(`officer/events/${eventId}/check-in`,"POST",officerCookie,{registrationId})); assert.equal(repeated.checkedInAt,checkin.checkedInAt);
    assert.equal((await request(`officer/events/${eventId}/export`,"GET",member.cookie)).status,403);
    const csv = await request(`officer/events/${eventId}/export`, "GET", officerCookie);
    assert.equal(csv.status, 200);
    const csvText = await csv.text();
    assert.ok(csvText.includes(profile.email));
    assert.ok(!csvText.includes(ticketToken));
    const invalid = await request("officer/events", "POST", officerCookie, { ...eventInput, title: "x".repeat(17000) });
    assert.equal(invalid.status, 413);
    assert.equal((await request("events?pageSize=999")).status,400);
    const officerBucket = createHash("sha256").update(`officer:${officer.id}`).digest("hex");
    await pool.query("UPDATE app_rate_limits SET count=180, expires_at=now()+interval '1 minute' WHERE bucket_key=$1", [officerBucket]);
    const throttled = await request("officer/session", "GET", officerCookie);
    assert.equal(throttled.status, 429);
    assert.equal(throttled.headers.get("retry-after"), "60");
    const throttleError = (await throttled.json()).error;
    assert.equal(throttleError.code, "RATE_LIMITED");
    assert.equal(throttled.headers.get("x-request-id"), throttleError.requestId);
    await pool.query("UPDATE app_rate_limits SET expires_at=now()-interval '1 second' WHERE bucket_key=$1", [officerBucket]);
    await data(await request("officer/session", "GET", officerCookie));
    const resetBucket = await pool.query("SELECT count FROM app_rate_limits WHERE bucket_key=$1", [officerBucket]);
    assert.equal(resetBucket.rows[0].count, 1, "Expired buckets reset instead of permanently blocking officers");
    await pool.query("DELETE FROM officers WHERE user_id=$1",[officer.id]);
    assert.equal((await request("officer/session", "GET", officerCookie)).status, 403);
    assert.equal((await request("officer/analytics", "GET", officer.cookie)).status, 403, "Permission revocation applies to an existing session");
    assertOAuthDenied(await googleCallback(googleProfile.sub), "officer_access_required");
    assert.equal((await authRequest(officer.subject, "sign-out", {}, officerCookie)).status, 200);
    assert.equal((await request("officer/session", "GET", officerCookie)).status, 401);
    assert.equal((await authRequest(member.subject, "sign-out", {}, member.cookie)).status, 200);
    assert.equal((await request("officer/session", "GET", member.cookie)).status, 401);
    delete process.env.GOOGLE_CLIENT_ID;
    const offline = await request("officer/session", "GET", officer.cookie);
    assert.equal(offline.status, 503);
    assert.ok(!(await offline.text()).includes(connectionString));
    await data(await request(`events/${eventId}`));
  } finally {
    await pool.query("DELETE FROM officer_audit WHERE actor_user_id=ANY($1::text[])", [userIds]);
    if (eventId) await pool.query("DELETE FROM events WHERE id=$1",[eventId]);
    const buckets = userIds.map(id => createHash("sha256").update(`officer:${id}`).digest("hex"));
    await pool.query("DELETE FROM app_rate_limits WHERE bucket_key=ANY($1::text[])", [buckets]);
    await pool.query('DELETE FROM "user" WHERE id = ANY($1::text[])',[userIds]);
    await pool.query('DELETE FROM "user" WHERE email = $1', [freshEmail]);
    await pool.query('DELETE FROM "verification" WHERE identifier = ANY($1::text[])', [oauthStates]);
    await pool.query('DELETE FROM "rateLimit" WHERE key = ANY($1::text[])', [[...authRateKeys]]);
    await pool.end(); await getPool().end();
  }
});
