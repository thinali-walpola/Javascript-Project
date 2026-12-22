
console.log("----------------------------------------  Build a Longest Word Finder App  --------------------------------------");

function findLongestWordLength(sentence) {
  const words = sentence.split(" ");
  let longestWord = 0;

  for (let word of words) {
    if (word.length > longestWord) {
      longestWord = word.length;
    }
  }

  return longestWord;
}

console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"));