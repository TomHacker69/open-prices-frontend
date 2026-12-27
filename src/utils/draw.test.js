import test from "node:test";
import assert from "node:assert/strict";
import drawUtils from "./draw.js";

test("computeCanvasFit keeps full width when height fits within maxHeight", () => {
  const result = drawUtils.computeCanvasFit({
    containerWidth: 500,
    imageWidth: 1000,
    imageHeight: 400,
    maxHeight: 600,
    forceFullImageHeight: false,
  });
  assert.equal(result.scale, 0.5);
  assert.equal(result.cssWidth, "100%");
  assert.equal(result.cssHeight, null);
});

test("computeCanvasFit caps tall images to maxHeight unless forced", () => {
  const capped = drawUtils.computeCanvasFit({
    containerWidth: 500,
    imageWidth: 1000,
    imageHeight: 2000,
    maxHeight: 400,
    forceFullImageHeight: false,
  });
  assert.equal(capped.cssWidth, "auto");
  assert.equal(capped.scale, 0.2);
  assert.equal(capped.cssHeight, "400px");

  const forced = drawUtils.computeCanvasFit({
    containerWidth: 500,
    imageWidth: 1000,
    imageHeight: 2000,
    maxHeight: 400,
    forceFullImageHeight: true,
  });
  assert.equal(forced.cssWidth, "100%");
  assert.equal(forced.scale, 0.5);
  assert.equal(forced.cssHeight, null);
});

test("isPointInRect handles both forward and reverse drag coordinates", () => {
  const forwardRect = { startX: 10, startY: 20, endX: 50, endY: 80 };
  const reverseRect = { startX: 50, startY: 80, endX: 10, endY: 20 };

  assert.equal(drawUtils.isPointInRect(30, 50, forwardRect), true);
  assert.equal(drawUtils.isPointInRect(30, 50, reverseRect), true);
  assert.equal(drawUtils.isPointInRect(9, 50, reverseRect), false);
  assert.equal(drawUtils.isPointInRect(30, 81, forwardRect), false);
});
