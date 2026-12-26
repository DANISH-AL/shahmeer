import { test } from "node:test";
import assert from "node:assert/strict";
import { boards, projects } from "./projects.ts";

test("the next board lands first and the stage never empties", () => {
  for (const n of [1, 2, 6])
    for (const reduced of [true, false]) {
      for (let frame = 0; frame <= 1000; frame++) {
        const { index, lift } = boards(frame / 1000, reduced, n);
        assert.ok(lift.includes(0));
        assert.ok(lift.every((v) => v >= 0 && v <= 1));
        if (reduced) assert.equal(lift[index], 0);
      }
      assert.equal(boards(1, reduced, n).index, n - 1);
    }
  assert.deepEqual(boards(0.6, false, 2).lift, [0, 0]);
  assert.equal(new Set(projects.map((p) => p.slug)).size, 6);
});
