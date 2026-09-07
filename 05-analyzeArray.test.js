const { analyzeArray, getAverage, getMin } = require("./05-analyzeArray.js");
const testingArray = [1, 3, 4, 5, 7];


test("return the average", () => {
  expect(getAverage(testingArray)).toBe(4);
});

test("return the minimum number", () => {
  expect(getMin(testingArray)).toBe(1);
});