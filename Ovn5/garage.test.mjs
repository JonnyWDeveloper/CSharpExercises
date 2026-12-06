import { test } from "node:test";
import { strict as assert } from "node:assert";
import { newGarage, park, remove, search, sampleGarage, readGarage } from "./garage.mjs";

const car = { type: "Car", registration: "abc123", color: "Red", wheels: "4", detail: "Volvo", fuel: "Electricity" };

test("parking validates, normalizes, respects capacity and rejects duplicate registrations", () => {
  const garage = park(newGarage(2), car);
  assert.equal(garage.vehicles[0].registration, "ABC123");
  assert.throws(() => park(garage, car), /already parked/);
  assert.throws(() => park(newGarage(1), { ...car, registration: "bad!" }), /six letters/);
  assert.throws(() => park(garage, { ...car, registration: "DEF123", wheels: "-1" }), /wheels/);
  assert.throws(() => park(park(garage, { ...car, registration: "DEF123" }), { ...car, registration: "GHI123" }), /full/);
});

test("sample inventory respects capacity and searches type, registration and properties", () => {
  assert.throws(() => sampleGarage(newGarage(14)), /15 spaces/);
  const garage = sampleGarage(newGarage(20));
  assert.equal(garage.vehicles.length, 15);
  assert.equal(search(garage.vehicles, "Car", "electricity").length, 3);
  assert.equal(search(garage.vehicles, "", "åäö123")[0].type, "Motorcycle");
  assert.equal(search(garage.vehicles, "Boat", "80")[0].registration, "KLM123");
});

test("remove and persisted data retain validated inventory", () => {
  const garage = park(newGarage(2), car);
  assert.deepEqual(readGarage(JSON.stringify(garage)), garage);
  assert.equal(remove(garage, "ABC123").vehicles.length, 0);
  assert.throws(() => remove(garage, "XXX123"), /not found/);
  assert.throws(() => readGarage('{"capacity":0,"vehicles":[]}'), /capacity/);
  assert.throws(() => readGarage('{"capacity":1,"vehicles":[{},{}]}'));
});
