
console.log("-------------------------------  Implement the Mutations Algorithm ----------------------------------------- ");

function mutation(arr) {
  const firstWord = arr[0].toLowerCase();
  const secondWord = arr[1].toLowerCase();

  return secondWord.split("").every(letter => firstWord.includes(letter));
};

mutation(["hello", "hey"]); //false
mutation(["zyxwvutsrqponmlkjihgfedcba", "qrstu"]) ; //true
mutation(["Mary", "Army"]); // true
mutation(["Alien", "line"]); //true
mutation(["floor", "for"]); //true
mutation(["hello", "neo"]) // false
mutation(["ate", "date"]); // false
mutation(["Tiger", "Zebra"]) ; //fasle
mutation(["Noel", "Ole"]); // true