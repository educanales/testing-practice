const calculator = require("./03-calculator");

test("Adds 2 + 2 to equal 4", () => {
  expect(calculator.add(2, 2)).toBe(4);
});

test("Subtract 3 - 2 to equal 1", () => {
  expect(calculator.subtract(3, 2)).toBe(1);
});

test("Divide 10 / 2 to equal 5", () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test("Multiply 4 x 4 to equal 16", () => {
  expect(calculator.multiply(4, 4)).toBe(16);
});