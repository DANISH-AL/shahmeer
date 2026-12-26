import { test } from "node:test";
import assert from "node:assert/strict";
import { localClock } from "./clock.ts";
test("city time follows daylight saving, independent of the visitor", () => {
  const la = localClock("America/Los_Angeles");
  const now = new Date("2026-07-01T10:03:00Z");
  assert.equal(la(now), "3:03 AM");
  assert.equal(la(new Date("2026-01-01T10:03:00Z")), "2:03 AM");
  assert.equal(localClock("Asia/Karachi")(now), "3:03 PM");
});
