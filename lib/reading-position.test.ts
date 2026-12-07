import test from "node:test";
import assert from "node:assert/strict";
import { readingFraction, resumeScrollY } from "./reading-position";

test("resumes at the same share of the prayer after the page height changes", () => {
  const saved = readingFraction(1200, 4000).toFixed(4);
  // Larger font: the prayer is now 6000px of scroll instead of 4000px.
  assert.equal(resumeScrollY(saved, 6000), 1800);
});

test("a finished prayer starts again at the top", () => {
  assert.equal(resumeScrollY(readingFraction(3990, 4000).toFixed(4), 4000), 0);
});

test("missing, corrupt or unscrollable positions start at the top", () => {
  assert.equal(resumeScrollY(null, 4000), 0);
  assert.equal(resumeScrollY("abc", 4000), 0);
  assert.equal(resumeScrollY("0.5", 0), 0);
  assert.equal(readingFraction(300, 0), 0);
});
