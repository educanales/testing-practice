
function analyzeArray(array) {
  const average = getAverage(array)
}

function getAverage(array) {
  const average = array.reduce((acumm, num) => acumm + num);
  return average / array.length;
}





module.exports = { analyzeArray, getAverage };