const capitalize = require("./01-capitalize");

test("Capitalize word to Word", () => {
  expect(capitalize("word")).toBe("Word");
});