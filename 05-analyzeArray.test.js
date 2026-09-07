const { analyzeArray, getAverage } = require("./05-analyzeArray.js");
const testingArray = [1, 3, 4, 5, 7];


test("return the average", () => {
  expect(getAverage(testingArray)).toBe(4);
});