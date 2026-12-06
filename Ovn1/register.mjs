export function createEmployee(firstName, lastName, currency, salary) {
  const value = salary.trim();
  if (!/^[+-]?\d+$/.test(value)) {
    throw new Error("Enter a whole number for the monthly salary.");
  }
  const amount = Number(value);
  if (!Number.isInteger(amount) || amount < -2147483648 || amount > 2147483647) {
    throw new Error("The monthly salary must fit in a 32-bit integer.");
  }
  return { firstName, lastName, currency: currency.toUpperCase(), amount };
}
