const heading = function (x) {
  return `${"\n" + x + "\n" + "-".repeat(x.length)}`;
};

const rehearsalNotes = function () {
  const musicNotes = [["mi", "fa", "so"], ["do", "mi"], ["fa"]];
  console.log(heading("Music notes"));
  console.log(musicNotes.flatMap(x => x).some(x => x === "do"));
};

const harmonyReview = function () {
  const notes = [["la", "la"], ["mi"], ["so", "la"]];
  console.log(heading("Harmony Review"));
  console.log(notes.flatMap(x => x).some(x => x === "so"));
};

const danceSteps = function () {
  const steps = [["step", "tap"], ["turn", "step"]];
  console.log(heading("class dance steps"));
  console.log(steps.flatMap(x => x).some(x => x === "turn"));
};

const fishTankMeasurement = function () {
  const measurements = [[5, 6], [7], [6]];
  console.log(heading("fish tank"));
  console.log(measurements.flatMap(x => x).some(x => x > 7));
};

const photoGraphyValues = function () {
  const values = [[2, 3], [1], [4, 2]];
  console.log(heading("Exposure values"));
  console.log(values.flatMap(x => x).some(x => x === 4));
};

const main = function () {
  rehearsalNotes();
  harmonyReview();
  danceSteps();
  fishTankMeasurement();
  photoGraphyValues();
};

main();