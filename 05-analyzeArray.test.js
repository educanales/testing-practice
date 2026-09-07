const analyzeArray = require("./05-analyzeArray.js");
const testingArray = [1, 3, 4, 5, 7];


test("return the average", () => {
  expect(analyzeArray(testingArray)).toBe(4);
});