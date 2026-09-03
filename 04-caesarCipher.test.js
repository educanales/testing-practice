// const moveLetters = require("./04-caesarCipher");
const compareWord = require("./04-caesarCipher");

// test("Shift 3 letters", () => {
//   expect(moveLetters(3)).toEqual([
//   'd', 'e', 'f', 'g', 'h', 'i',
//   'j', 'k', 'l', 'm', 'n', 'o',
//   'p', 'q', 'r', 's', 't', 'u',
//   'v', 'w', 'x', 'y', 'z', 'a',
//   'b', 'c'
//   ]);
// });

test("Shift 3 letters and cipher the word palabra", () => {
  expect(compareWord("xyz", 3)).toBe("abc");
});

test("Check case preservation", () => {
  expect(compareWord("HeLLo", 3)).toBe("KhOOr");
});

test("Check punctuation", () => {
  expect(compareWord("Hello, World!", 3)).toBe("Khoor, Zruog!");
});