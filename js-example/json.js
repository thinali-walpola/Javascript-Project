const user = {
  name: "John",
  age: 30,
  isAdmin: true
};

const jsonString = JSON.stringify(user);
console.log(jsonString);    //  {"name":"John","age":30,"isAdmin":true}

const developerObj = {
  firstName: "Jessica",
  isAwesome: true,
  isMusician: true,
  country: "USA",
};

// result: {"firstName":"Jessica","country":"USA"}
console.log(JSON.stringify(developerObj, ["firstName", "country"]));

const developerObj = {
  firstName: "Jessica",
  isAwesome: true,
  isMusician: true,
  country: "USA",
};

console.log(JSON.stringify(developerObj, null, 2));

/* result
{
  "firstName": "Jessica",
  "isAwesome": true,
  "isMusician": true,
  "country": "USA"
}
*/

const jsonStr = '{"name":"John","age":30,"isAdmin":true}';
const userObject = JSON.parse(jsonStr);
console.log(userObject);

// Result:
// { name: 'John', age: 30, isAdmin: true }


const person = {
  name: "Alice",
  age: 30
};

console.log(person.name); // "Alice"
console.log(person.job); // undefined

const pers = {
  name: "Alice",
  age: 30
};

console.log(pers.name); // "Alice"
console.log(pers.job); // undefined


const person1 = { name: "Alice", age: 30, city: "New York" };

const { name, age } = person1;

console.log(name); // Alice
console.log(age);  // 30

let person2 = { name: "Alice", age: 30, city: "New York" };

let { name: personName, age: personAge } = person2;

console.log(personName); // Alice
console.log(personAge); //  30

const recipe = {
  name: "Chocolate Cake",
  ingredients: {
    flour: "2 cups",
    sugar: "1 cup"
  }
};

// Extract `flour` from `ingredients`
const flour = recipe.ingredients.flour;
console.log(flour); // "2 cups"



function createPerson(name, age) {
  return { name, age };
}

let person3 = createPerson("Charlie", 35);
console.log(person3); // { name: "Charlie", age: 35 }