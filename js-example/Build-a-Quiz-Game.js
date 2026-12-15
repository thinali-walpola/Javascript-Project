

console.log("----------------------------------- Build a Quiz Game ---------------------------------------");

const questions = [
  {
    category: "Geography",
    question: "What is the capital city of Sri Lanka's Western Province?",
    choices: ["Colombo", "Kandy", "Galle"],
    answer: "Colombo"
  },
  {
    category: "Science",
    question: "Which planet is closest to the Sun?",
    choices: ["Venus", "Mercury", "Mars"],
    answer: "Mercury"
  },
  {
    category: "JavaScript",
    question: "Which method returns a new array without modifying the original?",
    choices: ["push()", "splice()", "slice()"],
    answer: "slice()"
  },
  {
    category: "Math",
    question: "What is 12 multiplied by 8?",
    choices: ["88", "96", "104"],
    answer: "96"
  },
  {
    category: "History",
    question: "In which decade did the World Wide Web become publicly available?",
    choices: ["1970s", "1980s", "1990s"],
    answer: "1990s"
  }
];

function getRandomQuestion(questionsArray) {
  const randomIndex = Math.floor(Math.random() * questionsArray.length);
  return questionsArray[randomIndex];
};

function getRandomComputerChoice(choicesArray) {
  const randomChoice = Math.floor(Math.random() * choicesArray.length);
  return choicesArray[randomChoice];
};

function getResults(questionObj, computerChoice) {
  if (computerChoice === questionObj.answer) {
    return "The computer's choice is correct!";
  }else {
    return `The computer's choice is wrong. The correct answer is: ${questionObj.answer}`;
  }
};