

console.log("---------------------- Build a Golf Score Translator ----------------------");
const tiger = {
    species : "Tiger", // propert : value,
    age : 5,  
    isEndangered :true,
}; // empty object


const elephant = {
  species: "Elephant",
  age: 10,
  isEndangered: true
};

const getSpecies = (animal) => {
  return animal.species;
}
console.log(getSpecies(tiger)); // tiger

const getAge = (animal) => {
  return animal.age;
}
console.log(getAge(tiger));

const addHabitat = (animal,habitat) => {
  animal.habitat = habitat;   // add new property using dot notation
  return habitat;     // return the updated object
}
console.log(addHabitat(tiger, "Rainforest"));