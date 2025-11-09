const heading = function (x) {
  return `${"\n" + x + "\n" + "-".repeat(x.length)}`;
};

const selectUnique = function (unqiueElements, currentElement) {
  if (!unqiueElements.includes(currentElement)) {
    unqiueElements.push(currentElement);
  }

  return unqiueElements;
};

const stargazingLogs = function () {
  const clubLogs = [["orion", "leo"], ["taurus"], ["orion", "gemini"]];
  console.log(heading("stargazing logs"));
  console.log(clubLogs.flatMap(x => x).reduce(selectUnique, []));
};

const duplicateRemoval = function () {
  const removeDuplicate = ["sparrow", "crow", "sparrow", "eagle", "crow"];
  console.log(heading("Duplicate removal"));
  console.log(removeDuplicate.reduce(selectUnique, []));
};

const attendanceCheck = function () {
  const distinctStudents = [["Asha", "Ravi", "Neel"], ["Ravi"], ["Asha", "Meera"]];
  console.log(heading("Attendance check"));
  console.log(distinctStudents.flatMap(x => x).reduce(selectUnique, []));
};

const workshopColour = function () {
  const colours = [["blue", "yellow"], ["yellow", "green"], ["blue"]];
  console.log(heading("art workshop colours"));
  console.log(colours.flatMap(x => x).reduce(selectUnique, []));
};

const ingredientInventory = function () {
  const lunchItems = [["rice", "lentils"], ["rice"], ["curd", "lentils"]];
  console.log(heading("Ingredient Inventory"));
  console.log(lunchItems.flatMap(x => x).reduce(selectUnique, []));
};

const parcelRecord = function () {
  const parcelSizes = ["small", "large", "medium", "small"];
  console.log(heading("Parcel Records"));
  console.log(parcelSizes.reduce(selectUnique, []));
};

const wildLife = function () {
  const animals = ["deer", "deer", "rabbit", "deer"];
  console.log(heading("sighting counts"));
  console.log(animals.reduce(selectUnique, []));
};

const basketInventory = function () {
  const fruits = [["apple", "banana"], ["apple"], ["apple", "orange"]];
  console.log(heading("basket inventory"));
  console.log(fruits.flatMap(x => x).reduce(selectUnique, []));
};

const marathonTitles = function () {
  const movies = [["Inception", "Dunkirk"], ["Interstellar"], ["Inception"]];
  console.log(heading('Movies Watched'));
  console.log(movies.flatMap(x => x).reduce(selectUnique, []));
};

const badgeSorting = function () {
  const badges = ["A", "B", "A", "C", "B"];
  console.log(heading("Badges sorting"));
  console.log(badges.flatMap(x => x).reduce(selectUnique, []));
};

const bouquets = function () {
  const flowers = [["rose", "lily"], ["lily", "tulip"]];
  console.log(heading("flowers in bouquet"));
  console.log(flowers.flatMap(x => x).reduce(selectUnique, []));
};

const trainAnnouncements = function () {
  const trains = [["A", "B"], ["B", "C"], ["A"]];
  console.log(heading("Train announcement"));
  console.log(trains.flatMap(x => x).reduce(selectUnique, []));
};

const snackList = function () {
  const snacks = [["idli", "vada"], ["vada", "upma"]];
  console.log(heading("snacks"));
  console.log(snacks.flatMap(x => x).reduce(selectUnique, []));
};
 
const photosContest = function () {
  const photos = [["sunset", "bird"], ["river"], ["sunset"]];
  console.log(heading("photos"));
  console.log(photos.flatMap(x => x).reduce(selectUnique, []));
};

const cafeIngredients = function () {
  const ingredients = [["cheese", "bread"], ["tomato"], ["bread"]];
  console.log(heading("cafe ingredients"));
  console.log(ingredients.flatMap(x => x).reduce(selectUnique, []));
};

const poetryWords = function () {
  const words = [["sky", "blue"], ["night"], ["sky", "dark"]];
  console.log(heading("student poetry words"));
  console.log(words.flatMap(x => x).reduce(selectUnique, []));
};

const giftBoxItems = function () {
  const items = [["toy", "sticker"], ["candy", "sticker"]];
  console.log(heading("gift box items"));
  console.log(items.flatMap(x => x).reduce(selectUnique, []));
};

const workshopAttendence = function () {
  const attendance = [["Tom", "Jerry"], ["Jerry", "Spike"]];
  console.log(heading("attendence"));
  console.log(attendance.flatMap(x => x).reduce(selectUnique, []));
};

const campStarNames = function () {
  const names = [["Vega", "Sirius"], ["Vega", "Rigel"]];
  console.log(heading("star names"));
  console.log(names.flatMap(x => x).reduce(selectUnique, []));
};

const teaFlavours = function () {
  const flavours = [["mint", "ginger"], ["lemon"], ["mint"]];
  console.log(heading("Tea flavours"));
  console.log(flavours.flatMap(x => x).reduce(selectUnique, []));
};

const drawingClassTools = function () {
  const tools = [["pencil", "charcoal"], ["ink"], ["pencil"]];
  console.log(heading("Drawing Tools"));
  console.log(tools.flatMap(x => x).reduce(selectUnique, []));
};

const cookingSpices = function () {
  const spices = [["salt", "pepper"], ["turmeric"], ["salt"]];
  console.log(heading("Cooking spicess"));
  console.log(spices.flatMap(x => x).reduce(selectUnique, []));
};

const main = function () {
  stargazingLogs();
  duplicateRemoval();
  attendanceCheck();
  workshopColour();
  ingredientInventory();
  parcelRecord();
  wildLife();
  basketInventory();
  marathonTitles();
  badgeSorting();
  bouquets();
  trainAnnouncements();
  snackList();
  photosContest();
  cafeIngredients();
  poetryWords();
  giftBoxItems();
  workshopAttendence();
  campStarNames();
  teaFlavours();
  drawingClassTools();
  cookingSpices();
};

main();