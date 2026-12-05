
function booWho(bool) {
  return typeof bool === "boolean";
}

console.log("-------------------- Build an Email Masker --------------------");
const email = "myEmail@email.com";
function maskEmail(email) {
  const atIndex = email.indexOf("@");
  const username = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  const firstChar = username[0];
  const lastChar = username[username.length - 1];
  const maskedPart = "*".repeat(username.length - 2);

  return firstChar + maskedPart + lastChar + domain;
}
console.log(maskEmail(email));



console.log("-------------------- Build an Loan Qualify Checker--------------------");
const minIncomeForDuplex = 60000;
const minCreditScoreForDuplex = 700;

const minIncomeForCondo = 45000;
const minCreditScoreForCondo = 680;

const minIncomeForCar = 30000;
const minCreditScoreForCar = 650;


function getLoanMessage(annualIncome, creditScore) {
  if(creditScore >= minCreditScoreForDuplex && annualIncome >= minIncomeForDuplex) {
    return "You qualify for a duplex, condo, and car loan.";
  } else if (annualIncome >= minIncomeForCondo && creditScore >= minCreditScoreForCondo) {
    return "You qualify for a condo and car loan.";
  } else if (annualIncome >= minIncomeForCar && creditScore >= minCreditScoreForCar) {
    return "You qualify for a car loan.";
  }else{
    return "You don't qualify for any loans."
  }
  
}

const duplexLoanMsg	= getLoanMessage(85000, 850);
const condoLoanMsg = getLoanMessage(65000, 690);
const carLoanMsg	= getLoanMessage(45000, 660);
const noLoanMsg	 = getLoanMessage(25000, 550);

console.log(duplexLoanMsg);
console.log(condoLoanMsg);
console.log(carLoanMsg);
console.log(noLoanMsg);

console.log("-------------------- Build a Celsius to Fahrenheit Converter --------------------");
function convertCtoF(c) {
  return (c * 9/5 )+ 32;

}
 convertCtoF(0);
 convertCtoF(-30);
 convertCtoF(-10);
 convertCtoF(0);
 convertCtoF(20);
 convertCtoF(30);

 console.log("-------------------- Build a Card Counting Assistant --------------------");
 
 let count = 0;

function cardCounter(card) {
  switch (card) {
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
      count++;
      break;
    case 10:
    case "J":
    case "Q":
    case "K":
    case "A":
      count--;
      break;
  }

  if (count > 0) {
    return count + " Bet";
  } else {
    return count + " Hold";
  }
}

console.log("-------------------- Build a Leap Year Calculator --------------------");
const year = 2000;
 function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    return year + " is a leap year.";
  } else {
    return year + " is not a leap year.";
  }
}
const result = isLeapYear(year);
console.log(result);

console.log("-------------------- Implement the Truncate a String Algorithm  --------------------");

function truncateString(str, num) {
  if (str.length > num) {
    return str.slice(0, num) + "...";
  }
  return str;
}
truncateString("Peter Piper picked a peck of pickled peppers", 11);

console.log("-------------------- Implement the Truncate a String Algorithm  --------------------");

function confirmEnding(str, target) {
  return str.slice(str.length - target.length) === target;
}

confirmEnding("Bastian", "n");
confirmEnding("Connor", "n");
confirmEnding("Walking on water and developing software from a specification are easy if both are frozen", "specification");