console.log("------------------------------------- Build A String Repeating Function ---------------------------------------");

function repeatStringNumTimes(str, num) {
    let result = "";
    for (let i = 0; i < num; i++) {
        result += str;
    }
    return result;
};

console.log(repeatStringNumTimes("*", 3));
console.log(repeatStringNumTimes("abc", 3));
console.log( repeatStringNumTimes("abc", -2));
console.log(repeatStringNumTimes("abc", 0));
console.log(repeatStringNumTimes("abc", 4));
