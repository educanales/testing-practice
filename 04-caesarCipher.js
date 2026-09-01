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
  const finalWord = newWord.map((letter, index) => {
    for (let i = 0; i <= indices.length; i++) {
      if (index === indices[i]) {
        return letter.toUpperCase();
      } else {
        return letter;
      }
    }
  });
  return finalWord.join(""); //pasa el array a string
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

console.log(compareWord("Xyz", 3));
// console.log(moveLetters());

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
