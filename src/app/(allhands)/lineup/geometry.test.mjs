import test from "node:test";
import assert from "node:assert/strict";
import { lineup } from "./geometry.ts";

for (const portrait of [false, true]) {
  const layout = portrait ? "portrait" : "desktop";
  const frame = (progress) => lineup(progress, portrait);
  const initial = frame(0);
  const final = frame(1);

  test(layout + " begins on even slots, front row on top", () => {
    const { people, count, card } = initial;
    assert.equal(count, 6);
    assert.equal(card, false);
    const columns = portrait ? 3 : 6;
    for (let i = 0; i < 6; i++) {
      const p = people[i];
      const expected = ((i % columns) + 0.5) / columns - 0.5;
      assert.ok(Math.abs(p.x - expected) < 1e-12);
      assert.equal(p.y, portrait ? (i < 3 ? -0.5 : 0.5) : 0);
      assert.equal(p.travel, 0);
      assert.equal(p.visible, true);
      if (portrait && i >= 3) assert.ok(p.z > people[i - 3].z);
    }
  });

  test(layout + " hides one person at a time, then swaps and fans out", () => {
    let last = initial;
    const counts = new Set();
    for (let step = 0; step <= 2000; step++) {
      const current = frame(step / 2000);
      const { count, card, people, arms } = current;
      counts.add(count);
      assert.ok(count <= last.count && last.count - count <= 1);
      assert.equal(count, people.filter((p) => p.visible).length + Number(card));
      people.forEach((p, index) => {
        assert.ok(p.travel >= last.people[index].travel && p.travel <= 1);
        if (!p.visible) {
          assert.equal(p.travel, 1);
          assert.deepEqual([p.x, p.y, p.bob, p.tilt], [0, 0, 0, 0]);
        }
      });
      if (card && !last.card) assert.equal(last.count, 1);
      if (arms.some((a) => a.reach > 0)) {
        assert.equal(count, 1);
        assert.equal(card, true);
      }
      last = current;
    }
    assert.deepEqual([...counts], [6, 5, 4, 3, 2, 1]);
  });

  test(layout + " ends on mirrored, settled arms after overshoot", () => {
    assert.equal(final.reveal, 1);
    assert.deepEqual(
      final.arms.map((a) => a.side),
      [-1, -1, -1, 1, 1, 1],
    );
    assert.deepEqual(
      final.arms.map((a) => a.angle),
      [-32, 0, 32, -32, 0, 32],
    );
    final.arms.forEach((arm, index) => {
      assert.equal(arm.reach, 1);
      assert.ok(frame(0.82 + (index % 3) * 0.035).arms[index].angle < arm.angle);
    });
    assert.deepEqual(frame(-1), initial);
    assert.deepEqual(frame(2), final);
  });

  test(layout + " reduced motion uses two still frames", () => {
    for (let step = 0; step <= 100; step++) {
      assert.deepEqual(lineup(step / 100, portrait, true), step < 50 ? initial : final);
    }
  });
}
