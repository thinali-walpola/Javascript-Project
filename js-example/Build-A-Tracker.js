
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

recipes.push(recipe1, recipe2, recipe3);

console.log(recipes);

console.log(recipes[0].name); // Spaghetti Carbonara
console.log(recipes[1].name); // Chicken Curry
console.log(recipes[2].name); // Vegetable Stir Fry

function getTotalIngredients(ingredients) {
  return ingredients.length;
}

function getDifficultyLevel(cookingTime) {
  if (cookingTime <= 30) {
    return "easy";
  } else if (cookingTime <= 60) {
    return "medium";
  } else {
    return "hard";
  }
};

const recipe1TotalIngredients = getTotalIngredients(recipe1.ingredients);

const recipe1DifficultyLevel = getDifficultyLevel(recipe1.cookingTime);

console.log(recipe1TotalIngredients);
console.log(recipe1DifficultyLevel);

recipe1.totalIngredients = getTotalIngredients(recipe1.ingredients);

recipe1.difficultyLevel = getDifficultyLevel(recipe1.cookingTime);

// Recipe 2
recipe2.totalIngredients = getTotalIngredients(recipe2.ingredients);
recipe2.difficultyLevel = getDifficultyLevel(recipe2.cookingTime);

// Recipe 3
recipe3.totalIngredients = getTotalIngredients(recipe3.ingredients);
recipe3.difficultyLevel = getDifficultyLevel(recipe3.cookingTime);

console.log(recipes);