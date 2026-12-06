import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createEmployee } from "./register.mjs";

test("creates employees with uppercase currency and integer salary", () => {
  assert.deepEqual(createEmployee("Alex", "Andersson", "sek", " +30000 "), {
    firstName: "Alex", lastName: "Andersson", currency: "SEK", amount: 30000
  });
  assert.equal(createEmployee("", "", "", "-2147483648").amount, -2147483648);
  assert.equal(createEmployee("", "", "usd", "2147483647").amount, 2147483647);
});

test("rejects invalid and out-of-range salaries", () => {
  for (const value of ["", "1.5", "1e3", "12abc", "2147483648", "-2147483649"]) {
    assert.throws(() => createEmployee("A", "B", "SEK", value));
  }
});
