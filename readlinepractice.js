const rs = require('readline-sync');

let score = 0;

// Question 1
let q1 = rs.question("What is the term for intentionally leaving a variable blank? ");
if (q1 === 'Null') { score++; }

// Question 2
let q2 = rs.question("What is the name of the JavaScript convention in which the first word of the variable is lowercase and all subsequent words are capitalized? ");
if (q2.toLowerCase() === 'camelCase') { score++; }

// Question 3
let q3 = rs.question("Is JavaScript case-sensitive? (yes/no) ");
if (q3.toLowerCase() === 'yes') { score++; }

// Question 4
let q4 = rs.question("When you convert data to a string, number, or boolean, are you performing an explicit or implicit type conversion? ");
if (q4.toLowerCase() === 'Explicit') { score++; }

// Question 5
let q5 = rs.question("Which numerical value will result in a false result? ");
if (q5 === '0') { score++; }

console.log("-----------------");
console.log("Quiz Finished!");
console.log("Your Score: " + score + "/5");
