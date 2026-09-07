
function analyzeArray(array) {
  const average = getAverage(array)
  const min = getMin(array);
  const max = getMax(array);
  const length = getLength(array);

  return {
    average: average,
    min: min,
    max: max,
    length: length,
  }
}

function getAverage(array) {
  const average = array.reduce((acumm, num) => acumm + num);
  return average / array.length;
}

function getMin(array) {
  return Math.min(...array);
}

function getMax(array) {
  return Math.max(...array);
}

function getLength(array) {
  return array.length;
}

console.log(analyzeArray([1, 8, 3, 4, 2, 6]));


module.exports = { analyzeArray, getAverage, getMin, getMax, getLength };