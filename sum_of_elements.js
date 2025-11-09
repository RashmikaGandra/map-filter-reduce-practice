const heading = function (x) {
  return `${"\n" + x + "\n" + "-".repeat(x.length)}`;
};

const sumOfArray = function (sum, number) {
  return sum + number;
};

const jarStocking = function () {
  const candiesAdded = [[5, 3], [2], [4, 1]];
  console.log(heading("count the candies"));
  console.log(candiesAdded.flatMap(x => x).reduce(sumOfArray, 0));
};

const milesTracker = function () {
  const miles = [[2, 3, 2], [4], [1, 1]];
  console.log(heading("Tracker miles"));
  console.log(miles.flatMap(x => x).reduce(sumOfArray, 0));
};

const vegetableCount = function () {
  const weights = [[4, 6], [2, 3, 1], [5]];
  console.log(heading("Vegetable count"));
  console.log(weights.flatMap(x => x).reduce(sumOfArray, 0));
};

const groupCompletion = function () {
  const chapters = [[1, 2], [3], [2, 4, 1]];
  console.log(heading("completed chapters"));
  console.log(chapters.flatMap(x => x).reduce(sumOfArray, 0));
};

const wateringAmount = function () {
  const waterUsed = [[1, 2, 1], [3], [2]];
  console.log(heading("watering amount"));
  console.log(waterUsed.flatMap(x => x).reduce(sumOfArray, 0));
};

const noOfCranes = function () {
  const paperCranes = [[3, 2], [1], [4]];
  console.log(heading("Total paper cranes"));
  console.log(paperCranes.flatMap(x => x).reduce(sumOfArray, 0));
};

const penDistribution = function () {
  const pens = [[2, 3], [1], [3, 2]];
  console.log(heading("Total pens"));
  console.log(pens.flatMap(x => x).reduce(sumOfArray, 0));
};

const exerciseCount = function () {
  const repetitions = [[10, 20], [5], [15, 10]];
  console.log(heading("Repetitions"));
  console.log(repetitions.flatMap(x => x).reduce(sumOfArray, 0));
};

const countOfPages = function () {
  const pages = [[12, 10], [5], [8, 7]];
  console.log(heading("Total pages"));
  console.log(pages.flatMap(x => x).reduce(sumOfArray, 0));
};

const fruitsWeight = function () {
  const weights = [[4, 3], [2], [3, 1]];
  console.log(heading("fruits weights"));
  console.log(weights.flatMap(x => x).reduce(sumOfArray, 0));
};

const joggingLap = function () {
  const laps = [[2, 3, 2], [1], [4]];
  console.log(heading("jogging lap"));
  console.log(laps.flatMap(x => x).reduce(sumOfArray, 0));
};

const gymRoutineCount = function () {
  const routineCount = [[6, 4], [3, 2]];
  console.log(heading("routine count"));
  console.log(routineCount.flatMap(x => x).reduce(sumOfArray, 0));
};

const candyDistribution = function () {
  const candyNumbers = [[1, 2, 3], [2]];
  console.log(heading("candy count"));
  console.log(candyNumbers.flatMap(x => x).reduce(sumOfArray, 0));
};

const passengersCheck = function () {
  const noOfPassengers = [[10, 12], [15]];
  console.log(heading("passengers check"));
  console.log(noOfPassengers.flatMap(x => x).reduce(sumOfArray, 0));

};

const groceryTally = function () {
  const quantities = [[3, 5], [2, 1]];
  console.log(heading("grocery tally"));
  console.log(quantities.flatMap(x => x).reduce(sumOfArray, 0));
};

const coinsTally = function () {
  const coins = [[1, 1, 2], [2, 1]];
  console.log(heading("coins collected"));
  console.log(coins.flatMap(x => x).reduce(sumOfArray, 0));
};

const main = function () {
  jarStocking();
  milesTracker();
  vegetableCount();
  groupCompletion();
  wateringAmount();
  noOfCranes();
  penDistribution();
  exerciseCount();
  countOfPages();
  fruitsWeight();
  joggingLap();
  gymRoutineCount();
  candyDistribution();
  passengersCheck();
  groceryTally();
  coinsTally();
};

main();