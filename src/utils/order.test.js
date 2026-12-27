import test from "node:test";
import assert from "node:assert/strict";
import orderUtils from "./order.js";

test("getOrderField strips leading dashes from comma-separated fields", () => {
  assert.equal(orderUtils.getOrderField("-date,-created"), "date,created");
  assert.equal(orderUtils.getOrderField("price"), "price");
});

test("isOrderDesc detects descending prefix", () => {
  assert.equal(orderUtils.isOrderDesc("-date,-created"), true);
  assert.equal(orderUtils.isOrderDesc("date"), false);
});

test("reverseOrder toggles ascending and descending on each field", () => {
  assert.equal(orderUtils.reverseOrder("-date,-created"), "date,created");
  assert.equal(orderUtils.reverseOrder("name"), "-name");
  assert.equal(orderUtils.reverseOrder("-date,name"), "date,-name");
});
