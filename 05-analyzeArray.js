
function analyzeArray(array) {
  const average = array.reduce((acumm, num) => acumm + num);
  return average / array.length;
}

module.exports = analyzeArray; 