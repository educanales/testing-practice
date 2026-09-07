const { analyzeArray, getAverage, getMin, getMax, getLength } = require("./05-analyzeArray.js");
const testingArray = [1, 3, 4, 5, 7];


test("return the average", () => {
  expect(getAverage(testingArray)).toBe(4);
});

test("return the minimum number", () => {
  expect(getMin(testingArray)).toBe(1);
});

test("return the maximum number", () => {
  expect(getMax(testingArray)).toBe(7);
});

test("return array length", () => {
  expect(getLength(testingArray)).toBe(5);
});