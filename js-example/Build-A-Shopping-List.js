
console.log("Grocery shopping list");

const shoppingList = [];

console.log("It will be nice to have some fruit to eat.");
shoppingList.push('Apples');
shoppingList.push("Grapes");

function getShoppingListMsg( shoppingList) {
  return "Current Shopping List: " + shoppingList ;
}
console.log(getShoppingListMsg(shoppingList));
console.log("It looks like we need to get some cooking oil.");
