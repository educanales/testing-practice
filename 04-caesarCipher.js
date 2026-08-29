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


function moveLetters(num) {
  return letters.slice(num).concat(letters.slice(0, num));
}

function compareWord(word, num) {
  const wordArr = word.split("");
  const indexOfWord = wordArr.map(letter => letters.indexOf(letter));
  const newLetters = moveLetters(num);
  const newWord = indexOfWord.map(index => newLetters[index]);
  return newWord.join("");
}



// console.log(compareWord("palabra", 5));
// console.log(moveLetters());

module.exports = moveLetters;
module.exports = compareWord;

// quitar las ABC primeras [x]
// quitar las XYZ ultimas [x]
// pegar ABC al final [x]
// pegar XYZ al principio [x]
// crear otra funcion que reciba una palabra [x]
// convertir el string en array [x]
// comparar cada letra del nuevo array con letters y guardar el index []
// cambiar cada letra por la del newArray []
