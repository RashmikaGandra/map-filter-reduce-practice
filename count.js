const heading = function (x) {
  return `${"\n" + x + "\n" + "-".repeat(x.length)}`;
};

const countBlue = function (count, colour) {
  return colour === "blue" ? count + 1 : count;
};

const ribbonCount = function () {
  const colours = ["red", "blue", "green", "blue", "red", "blue"];
  console.log(heading("Ribbon Count"));
  console.log("count of blue :", colours.reduce(countBlue, 0));
};

const countBook = function (count, book) {
  return book === "Dune" ? count + 1 : count; 
};

const returnCounter = function () {
  const returnedBooks = ["Dune", "Dune", "Foundation", "Dune"];
  console.log(heading("Returned books"));
  console.log(returnedBooks.reduce(countBook, 0));
};

const countFlavour = function (count, flavour) {
  return flavour === "chocolate" ? count + 1 : count;
};

const iceCreamOrders = function () {
  const flavours = [["vanilla", "chocolate"], ["strawberry"], ["chocolate"]];
  console.log(heading("ice cream orders"));
  console.log(flavours.flatMap(x => x).reduce(countFlavour, 0));
};

const countTrack1 = function (count, track) {
  return track === "track1" ? count + 1 : count;
};

const playlistTrack = function () {
  const tracks = ["track1", "track2", "track1"];
  console.log(heading("playlist track1"));
  console.log(tracks.reduce(countTrack1, 0));
};

const main = function () {
  ribbonCount();
  returnCounter();
  iceCreamOrders();
  playlistTrack();
};

main();