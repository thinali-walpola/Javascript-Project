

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
  return animal;     // return the updated object
}
console.log(addHabitat(tiger, "Rainforest"));

const updateAge = (animal, newAge) => {
  animal.age = newAge;  // update existing property using dot notation

  return animal;     // return the updated object
}
console.log(updateAge(elephant, 12));

const removeEndangeredStatus = (animal) => {
  delete animal.isEndangered;   // remove property using delete keyword
  return animal;  // return the updated object
};
console.log(removeEndangeredStatus(tiger));


const hasHabitat = (animal) => {
  return animal.hasOwnProperty("habitat"); // check if "habitat" property exists
};

console.log(hasHabitat(tiger));
console.log(hasHabitat(elephant));

const getProperty = (animal,propertyName) => {
  return animal[propertyName];
};
console.log(getProperty(tiger, "species"));
console.log(getProperty(elephant, "age"));