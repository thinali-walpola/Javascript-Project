console.log("------------------------------------- Build A String Repeating Function ---------------------------------------");

function repeatStringNumTimes(str, num) {
  if (num <= 0) {
    return "";
  }

  return str.repeat(num);
}

console.log(repeatStringNumTimes("*", 3));
console.log(repeatStringNumTimes("abc", 3));
console.log( repeatStringNumTimes("abc", -2));
console.log(repeatStringNumTimes("abc", 0));
console.log(repeatStringNumTimes("abc", 4));
