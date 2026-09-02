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
  const wordArr = word.split(""); // separa el array
  const indices = isUpper(wordArr);
  const lowerWordArr = wordArr.map(letter => letter.toLowerCase());
  const indexOfWord = lowerWordArr.map(letter => letters.indexOf(letter)); // crea un array con los index de cada letra
  const newLetters = moveLetters(num); // mueve las letras el numero de veces ingresado
  const newWord = indexOfWord.map(index => newLetters[index]); //crea un array con las letras movidas
  const finalWord = casePreservation(newWord, indices);
  console.log(finalWord);
  return finalWord.join(""); //pasa el array a string
}

// iterar word y ver si su index es igual a un elemento del array indices
//

function casePreservation(wordArray, indexArray) {
  return wordArray.map((letter, index) => {
    return indexArray.includes(index)
    ? letter.toUpperCase()
    : letter;
  });
}


const myArray = ["X", "y", "z"];

function isUpper(array) {
  return array.reduce((acumulador, letra, index) => {
    if (letra === letra.toUpperCase()) {
      acumulador.push(index);
    }
    return acumulador;
  }, []);
}

// console.log(isUpper(myArray));

console.log(compareWord("HeLLo", 3));
// console.log(moveLetters());


// ****
// const finalWord = newWord.reduce((acumulador, letter, index) => {
//     return indices.forEach(item => {
//       if (index === item) {        
//         acumulador.push(letter.toUpperCase());
//       } else {
//           acumulador.push(letter);
//         }
//       return acumulador;
//     });
//   }, []);

// ***
// for (let i = 0; i <= indices.length; i++) {
//       if (index === indices[i]) {
//         letter.toUpperCase();
//       } else {
//         letter;
//       }
//     }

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
// pasar word a minusculas []
// comparar indices guardados con los de word y convertilos a mayusculas
