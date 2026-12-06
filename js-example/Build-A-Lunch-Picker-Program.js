
console.log("---------------------- Build a Lunch Picker Program ----------------------");

const lunches = [];

function addLunchToEnd(lunches, item) {
  lunches.push(item);
  console.log(`${item} added to the end of the lunch menu.`);
}

addLunchToEnd(lunches, "Pizza");
addLunchToEnd(lunches, "Tacos");

console.log(lunches);
lunches.push("Burger");
console.log(lunches);


function addLunchToStart() {

}
console.log(Lunch Item +"  added to the end of the lunch menu.");

function removeLastLunch() {
  if(remove == true){
    console.log(Lunch Item +"removed from the end of the lunch menu.");
  }else{
    console.log("No lunches to remove.");
  }
}

function removeFirstLunch() {
  if(remove == true){
    console.log(Lunch Item +" removed from the start of the lunch menu.");
  }else{
    console.log("No lunches to remove." );
  }
}

function getRandomLunch() {
  if(remove == true){
    console.log("Randomly selected lunch: " + Lunch Item);
  }else{
    console.log("No lunches available.");
  }
}

function showLunchMenu() {
  
}