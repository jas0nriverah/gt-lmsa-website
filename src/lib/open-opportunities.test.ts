import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getHomeOpenOpportunities,
  getUnavailableOpportunities,
  getNominationOpportunities,
  getOpenNowOpportunities,
  openOpportunities,
} from "./open-opportunities";

test("open listings exclude unverified campus nominations and retain rolling service", (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-10-20T12:00:00Z"));
  const open = getOpenNowOpportunities();
  const pending = openOpportunities.filter((item) => item.requiresCampusConfirmation);
  assert.ok(pending.length > 0);
  for (const item of pending) {
    assert.ok(!open.some((candidate) => candidate.id === item.id));
  }
  assert.ok(open.some((item) => item.id === "grady-volunteer-program-2026"));
  assert.ok(open.some((item) => item.id === "gt-lead-fellows-2026-27"));
});

test("Soros expires from both open and homepage lists immediately after 2 p.m. ET", (t) => {
  const id = "pd-soros-fellowship-2027";
  const clock = t.mock.method(Date, "now", () => Date.parse("2026-10-29T18:00:00Z"));
  assert.ok(getOpenNowOpportunities().some((item) => item.id === id));
  assert.ok(getHomeOpenOpportunities().some((item) => item.id === id));
  clock.mock.mockImplementation(() => Date.parse("2026-10-29T18:00:00.001Z"));
  assert.ok(!getOpenNowOpportunities().some((item) => item.id === id));
  assert.ok(!getHomeOpenOpportunities().some((item) => item.id === id));
});

test("nomination notices expire after their national deadlines", (t) => {
  t.mock.method(Date, "now", () => Date.parse("2027-03-06T12:00:00Z"));
  assert.deepEqual(getNominationOpportunities(), []);
});

test("homepage features are capped at the first three confirmed open features by deadline", (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-12-27T12:00:00Z"));
  const open = getOpenNowOpportunities();
  const deadlines = open.map((item) => item.deadlineAt ? Date.parse(item.deadlineAt) : Infinity);
  assert.ok(deadlines.every((deadline, index) => index === 0 || deadline >= deadlines[index - 1]));
  const eligibleFeatures = open.filter((item) => item.featuredOnHome);
  assert.ok(eligibleFeatures.length > 3);
  assert.deepEqual(getHomeOpenOpportunities(), eligibleFeatures.slice(0, 3));
});

test("opportunity IDs are unique and usable as directory fragments", () => {
  const ids = openOpportunities.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test("official application outages are held outside open and homepage listings", (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-12-22T13:00:00Z"));
  const held = getUnavailableOpportunities();
  assert.deepEqual(held.map((item) => item.id).sort(), [
    "noaa-hollings-scholarship-2027", "uchicago-advanced-research-internship-2027",
  ]);
  for (const id of ["mayo-crisp-2027", "mayo-surf-2027"]) {
    assert.ok(getOpenNowOpportunities().some((item) => item.id === id));
  }
  for (const item of held) {
    assert.ok(!getOpenNowOpportunities().some((candidate) => candidate.id === item.id));
    assert.ok(!getHomeOpenOpportunities().some((candidate) => candidate.id === item.id));
  }
  for (const id of ["project-ahead-2027", "mayo-rochester-college-volunteer-spring-2027"]) {
    assert.ok(!getOpenNowOpportunities().some((item) => item.id === id));
    assert.ok(!getHomeOpenOpportunities().some((item) => item.id === id));
  }
});

test("CanSUR retires at the newly published 5 p.m. Eastern cutoff", (t) => {
  const clock = t.mock.method(Date, "now", () => Date.parse("2027-01-15T22:00:00Z"));
  assert.ok(getOpenNowOpportunities().some((item) => item.id === "case-cansur-2027"));
  clock.mock.mockImplementation(() => Date.parse("2027-01-15T22:00:00.001Z"));
  assert.ok(!getOpenNowOpportunities().some((item) => item.id === "case-cansur-2027"));
});
