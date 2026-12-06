
console.log("---------------------- Build a Lunch Picker Program ----------------------");


const lunches = [];

function addLunchToEnd(lunches, item) {
  lunches.push(item);
  console.log(`${item} added to the end of the lunch menu.`);
  return lunches;
}
addLunchToEnd(lunches, "Pizza");
addLunchToEnd(lunches, "Tacos");

console.log(lunches);
lunches.push("Burger");

function addLunchToStart(lunches, item) {
  lunches.push(item);
  
  console.log(`${item} added to the start of the lunch menu.`);
}

addLunchToStart(lunches, "Sushi");
console.log(lunches);
