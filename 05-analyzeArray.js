
function analyzeArray(array) {
  const average = getAverage(array)
  const min = getMin(array);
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




module.exports = { analyzeArray, getAverage, getMin, getMax };