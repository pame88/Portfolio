import assert from "node:assert/strict";
import test from "node:test";
import { chapterWavePaths } from "../src/utils/chapter-wave.ts";

const ids = ["overview", "the-product", "the-process"];

function coordinates(path: string): number[] {
  return path.replace(/[MC]/g, "").trim().split(/\s+/).map(Number);
}

test("chapter artwork is stable by id, with genuinely different contours per chapter", () => {
  const motifs = ids.map(chapterWavePaths);
  assert.deepEqual(chapterWavePaths(ids[0]), motifs[0]);
  assert.equal(
    new Set(motifs.map((paths) => JSON.stringify(paths))).size,
    ids.length,
  );
  const contours = motifs.map((paths) => {
    const values = coordinates(paths[0]);
    return values
      .filter((_, index) => index % 2 === 1)
      .map((y) => y - values[1]);
  });
  assert.equal(
    new Set(contours.map((points) => JSON.stringify(points))).size,
    ids.length,
  );
});

test("organic chapter strands stay smooth, bounded, and do not repeat every 600 units", () => {
  for (const id of ids) {
    const paths = chapterWavePaths(id);
    assert.equal(paths.length, 36);
    let repeatDifference = 0;
    for (const path of paths) {
      const values = coordinates(path);
      for (let index = 0; index < values.length; index += 2) {
        assert.ok(values[index] >= 0 && values[index] <= 1200);
        assert.ok(values[index + 1] > 0 && values[index + 1] < 288);
      }
      const heights = [values[1]];
      for (let index = 2; index < values.length; index += 6) {
        heights.push(values[index + 5]);
        if (index + 6 < values.length) {
          const incoming = values[index + 5] - values[index + 3];
          const outgoing = values[index + 7] - values[index + 5];
          assert.ok(Math.abs(incoming - outgoing) < 0.03);
        }
      }
      for (let index = 0; index <= 12; index++) {
        repeatDifference += Math.abs(heights[index + 12] - heights[index]);
      }
    }
    assert.ok(repeatDifference / (paths.length * 13) > 8);
  }
});
