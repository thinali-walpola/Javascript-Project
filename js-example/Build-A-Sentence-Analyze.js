console.log("------------------------------------- Build A String Repeating Function ---------------------------------------");

function getVowelCount(sentence) {
  let count = 0;

  for (let i = 0; i < sentence.length; i++) {
    if ("aeiouAEIOU".includes(sentence[i])) {
      count++;
    }
  }

  return count;
}

const vowelCount = getVowelCount("Apples are tasty fruits");
console.log(`Vowel Count: ${vowelCount}`);


function getConsonantCount(sentence) {
  let consonantCount = 0;

  for (let i = 0; i < sentence.length; i++) {
    if (!"aeiou".includes(sentence[i].toLowerCase()) && /[a-z]/i.test(sentence[i])) {
      consonantCount++;
    }
  }

  return consonantCount;
}

console.log(getConsonantCount("Apples are tasty fruits"));

const consonantCount = getConsonantCount("Coding is fun");
console.log(`Consonant Count: ${consonantCount}`);


function getPunctuationCount(sentence) {
  let punctuationCount = 0;

  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] !== " " && !/[a-z]/i.test(sentence[i])) {
      punctuationCount++;
    }
  }

  return punctuationCount;
}

const punctuationCount = getPunctuationCount("WHAT?!?!?!?!?");
console.log(`Punctuation Count: ${punctuationCount}`);



function getWordCount(sentence) {
  if (sentence.trim() === "") {
    return 0;
  }
  
  const words = sentence.trim().split(" ");
  let count = 0;

  for (const word of words) {
    if (word !== "") {
      count++;
    }
  }

  return count;
}

const getWordCount = getWordCount("I love freeCodeCamp");
console.log(`Word Count: ${getWordCount}`);