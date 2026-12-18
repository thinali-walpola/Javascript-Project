

console.log("------------------------------------- Build a Factorial Calculator ---------------------------------------");

const num = 5;
function factorialCalculator(num) {
    const result = 1;
    do{
        result ++;
    }while(result < num);
    return num;
};

const factorial = factorialCalculator(num);
const resultMsg = "Factorial of "+num+" is "+factorial;
console.log(resultMsg);