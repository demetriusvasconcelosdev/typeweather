import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/forecast.ts";
test("forecast rules", () => {
  assert.equal(d.normalizeCity(" Rio  Claro "), "Rio Claro");
});
