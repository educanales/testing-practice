const letters = [
  "a", "b", "c", "d", "e", "f", "g", "h", "i",
  "j", "k", "l", "m", "n", "o", "p", "q", "r",
  "s", "t", "u", "v", "w", "x", "y", "z"
];

function compareWord(word, num) {
  const wordArr = word.split("");
  const indices = isUpper(wordArr);
  const lowerWordArr = wordArr.map(letter => letter.toLowerCase());
  const indexOfWord = lowerWordArr.map(letter => letters.indexOf(letter));
  const newLetters = moveLetters(num);
  const newWord = getNewWord(indexOfWord, lowerWordArr, newLetters);
  const finalWord = casePreservation(newWord, indices);
  return finalWord.join("");
}

function getNewWord(indexWord, originalWord, newLetters) {
  return indexWord.map((char, index) => {
    if (char === -1) {
      return originalWord[index];
    } else {
      return newLetters[char];
    }
  })
}

function casePreservation(wordArray, indexArray) {
  return wordArray.map((letter, index) => {
    return indexArray.includes(index)
    ? letter.toUpperCase()
    : letter;
  });
}

function isUpper(array) {
  const pattern = /^[A-Za-z]$/;
  return array.reduce((acumulador, letra, index) => {
    if (letra === letra.toUpperCase() && pattern.test(letra)) {
      acumulador.push(index);
    }
    return acumulador;
  }, []);
}

function moveLetters(num) {
  return letters.slice(num).concat(letters.slice(0, num));
}

// console.log(compareWord("Hello, World!", 3));


module.exports = moveLetters;
module.exports = compareWord;
