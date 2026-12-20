console.log("------------------------------------- Build A String Repeating Function ---------------------------------------");

function repeatStringNumTimes(str, num) {
    let result = "";
    for (let i = 0; i < num; i++) {
        result += str;
    }
    return result;
};