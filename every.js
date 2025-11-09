const heading = function (x) {
  return `${"\n" + x + "\n" + "-".repeat(x.length)}`;
};

const sensorValidation = function () {
  const temperatures = [[22, 23], [25, 24, 22], [29]];
  console.log(heading("sensor validation"));
  console.log(temperatures.flatMap(x => x). every(x => x < 32));
};

const rainfallData = function () {
  const measurements = [[3, 4], [5, 2], [1]];
  console.log(heading("Rainfall Data"));
  console.log(measurements.flatMap(x => x).every(x => x > 0));
};

const electricalReading = function () {
  const readings = [[110, 115], [118], [109]];
  console.log(heading("electrical reading validation"));
  console.log(readings.flatMap(x => x).every(x => x < 120));
};

const main = function () {
  sensorValidation();
  rainfallData();
  electricalReading();
};

main();