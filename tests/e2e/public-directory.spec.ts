import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("resource search combines with category selection and clears", async ({ page }) => {
  await page.goto("/resources");
  const search = page.getByRole("searchbox", { name: "Search resources" });
  await search.fill("MCAT");
  await page.getByRole("combobox", { name: "Category" }).selectOption({ label: "Medical-school applications" });
  await expect(page.getByRole("heading", { name: "Medical-school applications" })).toBeVisible();
  await expect(page.locator("main li a").first()).toBeVisible();
  await search.fill("zz-no-such-resource");
  await expect(page.getByText("No matching resources")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(search).toHaveValue("");
  await expect(page.getByRole("combobox", { name: "Category" })).toHaveValue("");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("students can find scholarships and expand a listing", async ({ page }) => {
  await page.goto("/opportunities");
  const search = page.getByRole("searchbox", { name: "Search opportunities" });
  await page.getByRole("combobox", { name: "Filter by topic" }).selectOption({ label: "Scholarships & financial aid" });
  await search.fill("scholarship");
  const first = page.locator("main details").first();
  await first.locator("summary").click();
  await expect(first.locator("a").first()).toHaveAttribute("href", /^https:\/\//);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await search.fill("zz-no-such-application");
  await expect(page.getByText(/No matching opportunities/)).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(search).toHaveValue("");
});

test("retired routes do not offer local signup or feedback", async ({ request }) => {
  for (const path of ["/join", "/interest", "/member", "/help", "/get-involved"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect([307, 308]).toContain(response.status());
    const target = new URL(response.headers().location, response.url());
    if (path === "/join" || path === "/interest") {
      expect(target.href).toBe("https://gatech.campuslabs.com/engage/organization/lmsa");
    } else {
      expect(target.pathname).toBe("/about");
    }
  }
});

test("home highlights open the selected opportunity on a phone", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('main a[href^="/opportunities#"]').first();
  if (!await link.count()) return; // All featured applications may have expired.
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(new URL(href!, page.url()).href);
  const listing = page.locator(`details${new URL(page.url()).hash}`);
  await expect(listing).toHaveAttribute("open", "");
  await expect(listing.locator("summary")).toBeInViewport();
});

test("open application filters combine and clear", async ({ page }) => {
  await page.goto("/opportunities");
  const local = page.getByRole("checkbox", { name: "Atlanta" });
  await local.check();
  await expect(page.locator("#grady-volunteer-program-2026")).toBeVisible();
  await expect(page.locator("#scholarships")).toHaveCount(0);
  await page.getByRole("checkbox", { name: "Paid or stipend" }).check();
  await expect(page.locator("#grady-volunteer-program-2026")).toHaveCount(0);
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(local).not.toBeChecked();
  await expect(page.locator("#scholarships")).toBeVisible();
});

test("past calendar dates go straight to event details without a member prompt", async ({ page }) => {
  await page.goto("/events");
  const year = page.getByRole("spinbutton", { name: "Year" });
  await year.fill("2026");
  await year.press("Enter");
  await page.getByRole("combobox", { name: "Month", exact: true }).selectOption({ label: "October" });
  const meeting = page.locator('a[href="/events/b978ce11-0e75-4e1d-91cb-5fb6fd327001"]:visible').first();
  await meeting.click();
  await expect(page.getByText("Past event", { exact: true })).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/Sign in|Reserve my place|RSVP on/);
  await page.getByRole("link", { name: "All events" }).click();
  const archive = page.locator("#event-archive");
  await expect(archive.getByRole("heading", { name: "LMSA+ Interest Meeting", exact: true })).toBeVisible();
  await expect(archive.getByRole("img").first()).toBeVisible();
  await expect(archive.locator('a[href*="instagram.com"]')).toHaveCount(0);
});
