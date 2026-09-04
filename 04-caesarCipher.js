const lettersMayus = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I",
  "J", "K", "L", "M", "N", "O", "P", "Q", "R",
  "S", "T", "U", "V", "W", "X", "Y", "Z"
];

const letters = [
  "a", "b", "c", "d", "e", "f", "g", "h", "i",
  "j", "k", "l", "m", "n", "o", "p", "q", "r",
  "s", "t", "u", "v", "w", "x", "y", "z"
];

function compareWord(word, num) {
  const wordArr = word.split("");
  const indices = isUpper(wordArr);
  // console.log(indices);
  const lowerWordArr = wordArr.map(letter => letter.toLowerCase());
  // console.log(lowerWordArr);
  const indexOfWord = lowerWordArr.map(letter => letters.indexOf(letter));
  // console.log(indexOfWord);
  const newLetters = moveLetters(num);
  // console.log(newLetters);
  // const newWord = indexOfWord.map(index => newLetters[index]);
  const newWord = getNewWord(indexOfWord, lowerWordArr, newLetters);
  // console.log(newWord);
  const finalWord = casePreservation(newWord, indices);
  // console.log(finalWord);
  return finalWord.join("");
}

// separo la palabra en un array
// verifico si tiene mayusculas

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

// console.log(isUpper(myArray));

console.log(compareWord("Hello, World!", 3));
// console.log(moveLetters(3));

module.exports = moveLetters;
module.exports = compareWord;

// quitar las ABC primeras [x]
// quitar las XYZ ultimas [x]
// pegar ABC al final [x]
// pegar XYZ al principio [x]
// crear otra funcion que reciba una palabra [x]
// convertir el string en array [x]
// comparar cada letra del nuevo array con letters y guardar el index [x]
// cambiar cada letra por la del newArray [x]
// comprobar si word tiene mayusculas, si tiene guardar el index [x]
// pasar word a minusculas [*]
// comparar indices guardados con los de word y convertilos a mayusculas [*]
// verificar puntos y otros caracteres
