import { createHash, randomBytes, randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { Pool } from "pg";

const appOrigin = "http://127.0.0.1:3100";
const fixtureOrigin = "http://127.0.0.1:3111";
const testDatabaseUrl = process.env.TEST_DATABASE_URL!;
let createdEventId: string | undefined;
let createdUserId: string | undefined;

function atlantaDateTimeInput(instant: Date): string {
  const values = new Map<string, string>(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(instant).map(({ type, value }) => [type, value] as const),
  );
  return `${values.get("year")}-${values.get("month")}-${values.get("day")}T${values.get("hour")}:${values.get("minute")}`;
}

test.afterEach(async () => {
  if (!createdEventId && !createdUserId) return;
  const pool = new Pool({ connectionString: testDatabaseUrl, max: 1 });
  try {
    if (createdEventId) await pool.query("DELETE FROM events WHERE id = $1", [createdEventId]);
    if (createdUserId) await pool.query('DELETE FROM "user" WHERE id = $1', [createdUserId]);
  } finally {
    createdEventId = undefined;
    createdUserId = undefined;
    await pool.end();
  }
});

test("officers manage historical members and attendance while legacy sessions are denied", async ({ page }) => {
  const runId = randomUUID().slice(0, 8);
  const memberName = `Playwright Member ${runId}`;
  const eventTitle = `Synthetic browser event ${runId}`;
  const userId = randomUUID();
  const memberId = randomUUID();
  const registrationId = randomUUID();
  const ticketCode = randomBytes(32).toString("base64url");

  await page.goto("/officer");
  await expect(page.getByRole("button", { name: "Sign in with Google" })).toBeVisible();
  await page.goto(`${fixtureOrigin}/member`);
  await page.goto("/officer");
  const legacySession = await page.request.get("/api/platform/officer/analytics");
  expect(legacySession.status()).toBe(403);
  const profileEdit = await page.request.patch("/api/platform/me", {
    headers: { origin: appOrigin },
    data: { name: memberName, academicYear: "", major: "", interests: [] },
  });
  expect(profileEdit.status()).toBe(404);
  await expect(page.getByRole("status").filter({ hasText: "Officer access is required for this dashboard." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Officer workspace" })).toHaveCount(0);

  createdUserId = userId;
  const pool = new Pool({ connectionString: testDatabaseUrl, max: 1 });
  try {
    await pool.query('INSERT INTO "user" (id, name, email, "emailVerified") VALUES ($1, $2, $3, true)', [
      userId, memberName, `${userId}@example.test`,
    ]);
    await pool.query(
      "INSERT INTO members (id, user_id, name, email) VALUES ($1, $2, $3, $4)",
      [memberId, userId, memberName, `${userId}@example.test`],
    );
  } finally {
    await pool.end();
  }

  await page.goto(`${fixtureOrigin}/officer`);
  await expect(page.getByRole("heading", { name: "Officer workspace" })).toBeVisible();
  const officerViews = page.getByRole("navigation", { name: "Officer dashboard views" });
  await officerViews.getByRole("button", { name: "Members" }).click();
  await page.getByLabel("Search members").fill(memberName);
  await page.getByRole("button", { name: "Search", exact: true }).click();
  const pendingMember = page.locator("article").filter({ hasText: memberName });
  await expect(pendingMember).toBeVisible();
  await pendingMember.getByRole("button", { name: "Approve membership" }).click();
  await expect(page.getByRole("status").filter({
    hasText: `${memberName} membership is now active.`,
  })).toBeVisible();

  await officerViews.getByRole("button", { name: "Events" }).click();
  await page.getByRole("button", { name: "Create event", exact: true }).first().click();
  const start = new Date(Date.now() + 45 * 60_000);
  const end = new Date(start.getTime() + 2 * 60 * 60_000);
  await page.getByLabel("Event title").fill(eventTitle);
  await page.getByLabel("Category").fill("Browser test");
  await page.getByLabel("Description").fill("Synthetic Playwright event; test data only.");
  await page.getByLabel("Location").fill("Local test fixture");
  await page.getByLabel("Timing label").fill("Synthetic browser journey");
  await page.getByLabel("Starts at").fill(atlantaDateTimeInput(start));
  await page.getByLabel("Ends at").fill(atlantaDateTimeInput(end));
  await page.getByLabel("Publication status").selectOption("published");

  const eventCreated = page.waitForResponse((response) =>
    new URL(response.url()).pathname === "/api/platform/officer/events" &&
    response.request().method() === "POST",
  );
  const eventForm = page.locator("form").filter({ has: page.getByLabel("Event title") });
  await eventForm.getByRole("button", { name: "Create event", exact: true }).click();
  const createResponse = await eventCreated;
  expect(createResponse.status()).toBe(201);
  const createPayload = await createResponse.json() as { data?: { id?: string } };
  const eventId = createPayload.data?.id;
  expect(eventId).toMatch(/^[0-9a-f-]{36}$/i);
  if (!eventId) throw new Error("Event creation response did not include its ID.");
  createdEventId = eventId;
  await expect(page.getByRole("status").filter({ hasText: "Event was created." })).toBeVisible();

  const attendancePool = new Pool({ connectionString: testDatabaseUrl, max: 1 });
  try {
    await attendancePool.query(
      `INSERT INTO registrations (id, member_id, event_id, ticket_token_hash, ticket_expires_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [registrationId, memberId, eventId, createHash("sha256").update(ticketCode).digest("hex"), end],
    );
  } finally {
    await attendancePool.end();
  }

  const publicResponse = await page.request.get(`/api/platform/events/${eventId}`);
  expect(publicResponse.status()).toBe(200);
  expect((await publicResponse.json()).data).toMatchObject({ title: eventTitle, registeredCount: 1 });

  await page.getByRole("navigation", { name: "Officer dashboard views" })
    .getByRole("button", { name: "Attendance" }).click();
  const eventSelect = page.locator("#checkin-event");
  await expect(eventSelect).toBeVisible();
  await eventSelect.selectOption({ label: eventTitle });

  const registrationRow = page.getByRole("row").filter({ hasText: memberName });
  await expect(registrationRow).toBeVisible();
  await expect(registrationRow.locator("td").nth(0)).toHaveText(registrationId);

  await page.getByRole("radio", { name: "Pasted ticket code" }).check();
  await page.getByLabel("Attendee ticket code").fill(ticketCode);
  const confirmation = page.getByRole("checkbox", {
    name: "I confirm that the attendee presented this registration ID or ticket code for the selected event.",
  });
  const waitForCheckIn = () => page.waitForResponse(response =>
    new URL(response.url()).pathname === `/api/platform/officer/events/${eventId}/check-in` &&
    response.request().method() === "POST",
  );
  await confirmation.check();
  const firstCheckIn = waitForCheckIn();
  await page.getByRole("button", { name: "Confirm check-in" }).click();
  const firstResponse = await firstCheckIn;
  expect(firstResponse.status()).toBe(200);
  const firstResult = (await firstResponse.json()).data;
  expect(firstResult.checkedInAt).toEqual(expect.any(String));
  await expect(page.getByRole("status").filter({ hasText: `Check-in confirmed for ${memberName}` })).toBeVisible();
  const checkedInAt = registrationRow.locator("td").nth(3);
  await expect(checkedInAt).not.toHaveText("Not checked in");
  const firstRecordedTime = (await checkedInAt.innerText()).trim();

  await page.getByRole("radio", { name: "Registration ID" }).check();
  await page.getByRole("textbox", { name: "Registration ID" }).fill(registrationId);
  await confirmation.check();
  const repeatedCheckIn = waitForCheckIn();
  await page.getByRole("button", { name: "Confirm check-in" }).click();
  const repeatedResponse = await repeatedCheckIn;
  expect(repeatedResponse.status()).toBe(200);
  expect((await repeatedResponse.json()).data.checkedInAt).toBe(firstResult.checkedInAt);
  await expect(checkedInAt).toHaveText(firstRecordedTime);
});

test("officers preserve stale event edits, explicitly reload, and filter activity metadata", async ({ page }) => {
  const runId = randomUUID().slice(0, 8);
  const eventTitle = `Synthetic undated draft ${runId}`;
  let staleTab: typeof page | undefined;

  try {
    await page.goto(`${fixtureOrigin}/officer`);
    await expect(page.getByRole("heading", { name: "Officer workspace" })).toBeVisible();
    const officerViews = page.getByRole("navigation", { name: "Officer dashboard views" });
    await officerViews.getByRole("button", { name: "Events" }).click();
    await page.getByRole("button", { name: "Create event", exact: true }).first().click();

    const eventForm = page.locator("form").filter({ has: page.getByLabel("Event title") });
    await page.getByLabel("Event title").fill(eventTitle);
    await page.getByLabel("Category").fill("Playwright test");
    await page.getByLabel("Description").fill("Synthetic undated draft for the stale-edit browser test.");
    await page.getByLabel("Location").fill("Initial location");
    await page.getByLabel("Starts at").fill("");
    await page.getByLabel("Ends at").fill("");
    await page.getByLabel("Publication status").selectOption("draft");

    const eventCreated = page.waitForResponse((response) =>
      new URL(response.url()).pathname === "/api/platform/officer/events" &&
      response.request().method() === "POST",
    );
    await eventForm.getByRole("button", { name: "Create event", exact: true }).click();
    const createResponse = await eventCreated;
    expect(createResponse.status()).toBe(201);
    const createPayload = await createResponse.json() as {
      data?: { id?: string; startsAt?: string | null; endsAt?: string | null; publicationStatus?: string; registrationStatus?: string; version?: number };
    };
    const eventId = createPayload.data?.id;
    if (eventId) createdEventId = eventId;
    expect(eventId).toMatch(/^[0-9a-f-]{36}$/i);
    if (!eventId) throw new Error("Event creation response did not include its ID.");
    expect(createPayload.data).toMatchObject({
      startsAt: null,
      endsAt: null,
      publicationStatus: "draft",
      registrationStatus: "closed",
      version: 1,
    });
    await expect(page.getByRole("status").filter({ hasText: "Event was created." })).toBeVisible();

    staleTab = await page.context().newPage();
    await staleTab.goto(`${fixtureOrigin}/officer`);
    await expect(staleTab.getByRole("heading", { name: "Officer workspace" })).toBeVisible();
    const staleViews = staleTab.getByRole("navigation", { name: "Officer dashboard views" });
    await staleViews.getByRole("button", { name: "Events" }).click();
    const staleEventCard = staleTab.locator("article").filter({ hasText: eventTitle });
    await expect(staleEventCard).toBeVisible();
    await staleEventCard.getByRole("button", { name: "Edit", exact: true }).click();
    const staleForm = staleTab.locator("form").filter({ has: staleTab.getByLabel("Event title") });
    await staleTab.getByLabel("Location").fill("Unsaved location");

    const writerEventCard = page.locator("article").filter({ hasText: eventTitle });
    await expect(writerEventCard).toBeVisible();
    await writerEventCard.getByRole("button", { name: "Edit", exact: true }).click();
    await page.getByLabel("Location").fill("Saved location");
    const savedResponsePromise = page.waitForResponse((response) =>
      new URL(response.url()).pathname === `/api/platform/officer/events/${eventId}` &&
      response.request().method() === "PATCH",
    );
    await eventForm.getByRole("button", { name: "Save event changes" }).click();
    const savedResponse = await savedResponsePromise;
    expect(savedResponse.status()).toBe(200);
    expect(savedResponse.request().postDataJSON()).toMatchObject({ expectedVersion: 1, location: "Saved location" });
    const savedPayload = await savedResponse.json() as { data?: { location?: string; version?: number } };
    expect(savedPayload.data).toMatchObject({ location: "Saved location", version: 2 });
    await expect(page.getByRole("status").filter({ hasText: "Event changes were saved." })).toBeVisible();

    const staleResponsePromise = staleTab.waitForResponse((response) =>
      new URL(response.url()).pathname === `/api/platform/officer/events/${eventId}` &&
      response.request().method() === "PATCH",
    );
    await staleForm.getByRole("button", { name: "Save event changes" }).click();
    const staleResponse = await staleResponsePromise;
    expect(staleResponse.status()).toBe(409);
    const stalePayload = await staleResponse.json() as { error?: { code?: string } };
    expect(stalePayload.error?.code).toBe("STALE_EVENT");
    await expect(staleTab.getByRole("alert").filter({
      hasText: "Your unsaved changes are still here",
    })).toContainText("Your unsaved changes are still here");
    await expect(staleTab.getByLabel("Location")).toHaveValue("Unsaved location");

    const reloadResponsePromise = staleTab.waitForResponse((response) =>
      new URL(response.url()).pathname === `/api/platform/officer/events/${eventId}` &&
      response.request().method() === "GET",
    );
    await staleTab.getByRole("button", {
      name: "Reload latest event (discard unsaved changes)",
      exact: true,
    }).click();
    const reloadResponse = await reloadResponsePromise;
    expect(reloadResponse.status()).toBe(200);
    const reloadPayload = await reloadResponse.json() as { data?: { location?: string; version?: number } };
    expect(reloadPayload.data).toMatchObject({ location: "Saved location", version: 2 });
    await expect(staleTab.getByLabel("Location")).toHaveValue("Saved location");
    await expect(staleTab.getByRole("status").filter({
      hasText: "Loaded the latest event. Your unsaved changes were discarded.",
    })).toBeVisible();

    await staleViews.getByRole("button", { name: "Activity" }).click();
    const actionFilter = staleTab.locator("#officer-audit-action");
    await expect(actionFilter).toBeEnabled();
    const filteredAuditPromise = staleTab.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname === "/api/platform/officer/audit" &&
        url.searchParams.get("action") === "event.updated";
    });
    await actionFilter.selectOption("event.updated");
    const filteredAuditResponse = await filteredAuditPromise;
    expect(filteredAuditResponse.status()).toBe(200);
    const auditPayload = await filteredAuditResponse.json() as {
      data?: { items?: { action?: string; targetId?: string }[] };
    };
    expect(auditPayload.data?.items).toEqual(expect.arrayContaining([
      expect.objectContaining({ action: "event.updated", targetId: eventId }),
    ]));

    const auditEntry = staleTab.locator("article").filter({ hasText: eventId });
    await expect(auditEntry).toHaveCount(1);
    await expect(auditEntry.getByRole("heading", { name: "Event updated" })).toBeVisible();
    await auditEntry.locator("details > summary").filter({ hasText: /^View change details$/ }).click();
    for (const detail of [
      "Previous publication status",
      "Publication status",
      "Previous registration status",
      "Registration status",
      "Previous version",
      "Version",
    ]) {
      await expect(auditEntry.getByText(detail, { exact: true })).toBeVisible();
    }
    await expect(auditEntry).not.toContainText("Saved location");
  } finally {
    await staleTab?.close();
  }
});
