const readline = require('readline-sync');

console.log("=========================================");
console.log("Welcome to the Values, Data Types, and Operations Quiz!");
console.log("=========================================\n");

// 1. Prompt the user for their name and greet them
let userName = readline.question("Please enter your name: ");
console.log(`\nHello, ${userName}! Let's test your knowledge of JavaScript.\n`);

// Store the user’s answers in an array
let answers = [];

// 2. Ask 5 questions about Values, Data Types, and Operations
console.log("Question 1: What is the resulting data type if you add a string and a number (e.g., '5' + 2)?");
let ans1 = readline.question("Your Answer: ");
answers.push(ans1);

console.log("\nQuestion 2: Which arithmetic operator is used to find the remainder of a division?");
let ans2 = readline.question("Your Answer: ");
answers.push(ans2);

console.log("\nQuestion 3: What is the output of the `typeof` operator for the value 42?");
let ans3 = readline.question("Your Answer: ");
answers.push(ans3);

// This question explicitly prompts the user for a number
console.log("\nQuestion 4: If you convert the string '100' to a number and add 5, what is the total? (Please enter a number)");
let ans4 = readline.question("Your Answer: ");
answers.push(ans4);

console.log("\nQuestion 5: What is the boolean evaluation of an empty string in JavaScript?");
let ans5 = readline.question("Your Answer: ");
answers.push(ans5);

// 3. Print the value of those answers back to the user
console.log("\n=========================================");
console.log(`Thank you for completing the quiz, ${userName}!`);
console.log("=========================================");
console.log(`Answer 1: ${answers[0]}`);
console.log(`Answer 2: ${answers[1]}`);
console.log(`Answer 3: ${answers[2]}`);
console.log(`Answer 4: ${answers[3]}`);
console.log(`Answer 5: ${answers[4]}`);
