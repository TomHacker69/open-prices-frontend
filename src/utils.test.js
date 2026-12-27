import test from "node:test";
import assert from "node:assert/strict";
import utils from "./utils.js";

test("getDocumentScrollPercentage returns 0 instead of NaN when page is not scrollable", () => {
  const originalDocument = globalThis.document;
  globalThis.document = {
    documentElement: { scrollTop: 0, scrollHeight: 800, clientHeight: 800 },
    body: { scrollTop: 0 },
  };
  try {
    assert.equal(utils.getDocumentScrollPercentage(), 0);
    globalThis.document.documentElement.scrollHeight = 1800;
    globalThis.document.documentElement.scrollTop = 500;
    assert.equal(utils.getDocumentScrollPercentage(), 50);
  } finally {
    globalThis.document = originalDocument;
  }
});

test("isNumber handles numeric values cleanly", () => {
  assert.equal(utils.isNumber("123"), true);
  assert.equal(utils.isNumber(42.5), true);
  assert.equal(utils.isNumber("N123"), false);
  assert.equal(utils.isNumber(Infinity), false);
});

test("numericOnly and numericAndWildcardOnly filter invalid characters", () => {
  assert.equal(utils.numericOnly("a1b2*3"), "123");
  assert.equal(utils.numericAndWildcardOnly("a1b2*3"), "12*3");
});

test("slugify normalizes diacritics, apostrophes, and punctuation", () => {
  assert.equal(utils.slugify("L'Épicerie Bio & Co"), "lepicerie-bio-co");
});

test("isURL and getURLOrigin validate and extract origin", () => {
  assert.equal(utils.isURL("https://prices.openfoodfacts.org/prices"), true);
  assert.equal(utils.isURL("not-a-url"), false);
  assert.equal(
    utils.getURLOrigin("https://prices.openfoodfacts.org/prices/1"),
    "https://prices.openfoodfacts.org",
  );
  assert.equal(utils.getURLOrigin("invalid"), null);
});

test("toArray and addObjectToArray / removeObjectFromArray behave consistently", () => {
  assert.deepEqual(utils.toArray(null), []);
  assert.deepEqual(utils.toArray("a"), ["a"]);
  assert.deepEqual(utils.toArray(["a", "b"]), ["a", "b"]);

  const items = [{ id: 1 }, { id: 2 }];
  utils.addObjectToArray(items, { id: 1 }, true);
  assert.deepEqual(items, [{ id: 1 }, { id: 2 }]);
  utils.removeObjectFromArray(items, { id: 1 });
  assert.deepEqual(items, [{ id: 2 }]);
});

test("toTitleCase, replaceCommaWithDot, replaceStringWithList, and getOFFUsernameFromAuthToken work as expected", () => {
  assert.equal(utils.toTitleCase("hello world"), "Hello World");
  assert.equal(utils.replaceCommaWithDot("12,34"), "12.34");
  assert.deepEqual(utils.replaceStringWithList(null), []);
  assert.deepEqual(utils.replaceStringWithList("en:fr"), ["en:fr"]);
  assert.equal(utils.getOFFUsernameFromAuthToken("alice__1234-5678"), "alice");
});
