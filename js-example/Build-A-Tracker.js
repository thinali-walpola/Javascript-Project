
console.log("Hello, welcome to the tracker!");
const recipes = [] ;




/* 
const recipe2 = [];
const recipe3= [];

const recipe4 = {
        recipeName2: ["Chicken Tikka Masala", "Chicken, yogurt, spices, tomato sauce"],
        recipeName3: ["Beef Stroganoff", "Beef, mushrooms, onions, sour cream"] };  


_____________________________________________________________________________________________________
________________________________ ******************************** ___________________________________
_____________________________________________________________________________________________________
This is valid JavaScript, but there is a better structure for this situation.
1. Use nested objects

const recipes = {
  recipe2: {
    name: "Chicken Tikka Masala",
    ingredients: ["Chicken", "Yogurt", "Spices", "Tomato sauce"]
  },

  recipe3: {
    name: "Beef Stroganoff",
    ingredients: ["Beef", "Mushrooms", "Onions", "Sour cream"]
  }
};
*/

const recipe1 = {
  name: "Spaghetti Carbonara",
  ingredients: ["spaghetti", "Parmesan cheese", "pancetta", "black pepper"],
  cookingTime : 22,
  totalIngredients : null ,
  difficultyLevel : ""
};

const recipe2 ={
  name : "Chicken Curry",
  ingredients :	["chicken breast", "coconut milk", "curry powder", "onion", "garlic"],
  cookingTime : 42,
  totalIngredients : null,
  difficultyLevel : ""
};

const recipe3 ={
  name	:"Vegetable Stir Fry",
  ingredients :	["broccoli", "carrot", "bell pepper"],
  cookingTime :	15,
  totalIngredients :	null,
  difficultyLevel	: ""
};


const recipe1Name = recipe1.name;
const recipe2CookingTime = recipe2.cookingTime;
const recipe3Ingredients = recipe3.ingredients;

console.log(recipe1Name);

console.log(recipe2CookingTime);

console.log(recipe3Ingredients);