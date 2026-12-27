import test from "node:test";
import assert from "node:assert/strict";
import barcodeUtils from "./barcode.js";

test("isBarcodeValid validates EAN-8, UPC-A, EAN-13, and GTIN-14 check digits", () => {
  assert.equal(barcodeUtils.isBarcodeValid("3011360030498"), true);
  assert.equal(barcodeUtils.isBarcodeValid("036000291452"), true);
  assert.equal(barcodeUtils.isBarcodeValid("73513537"), true);
  assert.equal(barcodeUtils.isBarcodeValid("10012345678902"), true);
});

test("isBarcodeValid rejects wrong check digits and unsupported lengths", () => {
  assert.equal(barcodeUtils.isBarcodeValid("3011360030499"), false);
  assert.equal(barcodeUtils.isBarcodeValid("12345"), false);
  assert.equal(barcodeUtils.isBarcodeValid("123456789012345"), false);
  assert.equal(barcodeUtils.isBarcodeValid("301136003049a"), false);
});

test("isBarcodeTooLong checks length > 13", () => {
  assert.equal(barcodeUtils.isBarcodeTooLong("3011360030498"), false);
  assert.equal(barcodeUtils.isBarcodeTooLong("10012345678902"), true);
});

test("cleanBarcode strips non-digits and extracts Carrefour 19/22-digit EAN", () => {
  assert.equal(barcodeUtils.cleanBarcode("3011-3600-30498"), "3011360030498");
  assert.equal(
    barcodeUtils.cleanBarcode("1824923119789831280"),
    "3119789831280",
  );
  assert.equal(
    barcodeUtils.cleanBarcode("1824923119789831280051"),
    "3119789831280",
  );
});

test("normalizeBarcode left-pads 9..12 digit codes to 13 digits", () => {
  assert.equal(barcodeUtils.normalizeBarcode("36000291452"), "0036000291452");
  assert.equal(barcodeUtils.normalizeBarcode("73513537"), "73513537");
  assert.equal(barcodeUtils.normalizeBarcode("3011360030498"), "3011360030498");
});
