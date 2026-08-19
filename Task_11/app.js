// Section 1: if / else Basics

// 1. if statement kya hoti hai?
// if condition true ho to code execute hota hai.

// 2. else ka use kab hota hai?
// Jab if condition false ho.

// 3. Positive number example
let positiveNum = 5;

if (positiveNum > 0) {
  console.log("Positive");
}

// 4. Even ya Odd program
let evenOddNum = 4;
``;

if (evenOddNum % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// 5. Output kya hoga?
let x1 = 10;

if (x1 > 5) {
  console.log("Big");
} else {
  console.log("Small");
}

// Output: Big

// 6. Output kya hoga?
let x2 = 2;

if (x2 > 5) {
  console.log("Yes");
} else {
  console.log("No");
}

// Output: No

// 7. Age check program
let age1 = 20;

if (age1 >= 18) {
  console.log("Allowed");
} else {
  console.log("Not Allowed");
}

// 8. Agar condition false ho to else execute hota hai.

// Section 2: else if Ladder

// 9. else if multiple conditions check karta hai.

// 10. Jab ek se zyada conditions check karni ho.

// 11. Grade system
let marks1 = 85;

if (marks1 >= 90) {
  console.log("A");
} else if (marks1 >= 70) {
  console.log("B");
} else {
  console.log("C");
}

// 12. Output kya hoga?
let marks2 = 75;

if (marks2 >= 90) {
  console.log("A");
} else if (marks2 >= 70) {
  console.log("B");
} else {
  console.log("C");
}

// Output: B

// 13. Positive, Negative, Zero
let numberCheck = -5;

if (numberCheck > 0) {
  console.log("Positive");
} else if (numberCheck < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// 14. Multiple else if ka benefit:
// Multiple conditions easily check hoti hain.

// 15. Ek se zyada else block nahi ho sakte.

// Section 3: Nested Conditions

// 16. Nested if:
// if ke andar dusra if.

// 17. Example
let age2 = 20;
let hasID = true;

if (age2 >= 18) {
  if (hasID) {
    console.log("Allowed");
  }
}

// 18. Output kya hoga?
let age3 = 20;
let hasID2 = true;

if (age3 >= 18) {
  if (hasID2) {
    console.log("Allowed");
  } else {
    console.log("No ID");
  }
}

// Output: Allowed

// 19. Login system
let username = "admin";
let password = "1234";

if (username === "admin") {
  if (password === "1234") {
    console.log("Login Success");
  } else {
    console.log("Wrong Password");
  }
} else {
  console.log("Wrong Username");
}

// 20. Nested vs simple if:
// Nested if mein ek condition ke andar dusri condition hoti hai.

// 21. Deep nesting confusing ho jati hai.

// 22. Real-life example:
// ATM card valid → pin correct → cash withdraw

// Section 4: switch Statement

// 23. switch multiple exact values check karta hai.

// 24. Jab exact values compare karni ho.

// 25. Day example
let day1 = 1;

switch (day1) {
  case 1:
    console.log("Mon");
    break;

  case 2:
    console.log("Tue");
    break;

  default:
    console.log("Invalid");
}

// 26. Output kya hoga?
let day2 = 2;

switch (day2) {
  case 1:
    console.log("Mon");
    break;

  case 2:
    console.log("Tue");
    break;

  default:
    console.log("Invalid");
}

// Output: Tue

// 27. break switch ko stop karta hai.

// 28. break na ho to next cases bhi chalenge.

// 29. default tab chalta hai jab koi case match na ho.

// 30. switch exact values ke liye better hai.

// Section 5: for Loop

// 31. for loop repeat code chalata hai.

// 32. Syntax
for (let i = 0; i < 1; i++) {
  console.log("For Loop Syntax");
}

// 33. 1 se 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 34. Even numbers 1–20
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

// 35. Output kya hoga?
for (let i = 1; i <= 3; i++) {
  console.log(i);
}

// Output:
// 1
// 2
// 3

// 36. Reverse loop
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// 37. Infinite loop:
// for (;;) {}

// 38. Array print loop
let arr = [1, 2, 3];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// Section 6: while Loop

// 39. while loop:
// Jab tak condition true ho.

// 40. for aur while difference:
// for compact hota hai.

// 41. 1 se 5 print
let i1 = 1;

while (i1 <= 5) {
  console.log(i1);
  i1++;
}

// 42. Output kya hoga?
let i2 = 1;

while (i2 <= 3) {
  console.log(i2);
  i2++;
}

// Output:
// 1
// 2
// 3

// 43. Infinite while loop
// while (true) {
//   console.log("Hello");
// }

// 44. while tab use hota hai jab iterations unknown hon.

// Section 7: do...while Loop

// 45. do while:
// Code pehle chalta hai.

// 46. Difference:
// do while ek baar zaroor chalta hai.

// 47. Output kya hoga?
let i3 = 5;

do {
  console.log(i3);
  i3++;
} while (i3 < 5);

// Output: 5

// 48. Useful example
let passwordInput;

do {
  passwordInput = "1234";
} while (passwordInput !== "1234");

// Section 8: break & continue

// 49. break loop stop karta hai.

// 50. continue current iteration skip karta hai.

// 51. Output kya hoga?
for (let i = 1; i <= 5; i++) {
  if (i === 3) break;

  console.log(i);
}

// Output:
// 1
// 2

// 52. Output kya hoga?
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;

  console.log(i);
}

// Output:
// 1
// 2
// 4
// 5

// 53. break vs continue:
// break loop end karta hai.
// continue ek iteration skip karta hai.

// 54. Real examples:
// break → game quit
// continue → invalid input skip

// Section 9: Functions Basics

// 55. Function reusable code block hota hai.

// 56. Code reuse ke liye use hota hai.

// 57. Hello function
function greetHello() {
  console.log("Hello");
}

greetHello();

// 58. Function syntax
function sampleFunction() {
  console.log("Function Syntax");
}

sampleFunction();

// 59. Function call:
// Function ko chalana.

// 60. Output kya hoga?
function test() {
  console.log("Hi");
}

test();

// Output: Hi

// Section 10: Parameters & Return

// 61. Parameter:
// Function variables.

// 62. Argument:
// Function call ki values.

// 63. Add function
function add(a, b) {
  return a + b;
}

console.log(add(2, 3));

// 64. return value wapas deta hai.

// 65. Output kya hoga?
function addNumbers(a, b) {
  return a + b;
}

console.log(addNumbers(2, 3));

// Output: 5

// 66. return na ho to undefined milta hai.

// 67. Square function
function square(num) {
  return num * num;
}

console.log(square(4));

// 68. return ke baad code execute nahi hota.

// Section 11: Default Parameters

// 69. Default parameter:
// Default value use hoti hai.

// 70. Syntax
function demo(value = 5) {
  console.log(value);
}

demo();

// 71. Output kya hoga?
function greet(name = "Guest") {
  console.log(name);
}

greet();

// Output: Guest

// 72. Output kya hoga?
greet("Ali");

// Output: Ali

// 73. Benefit:
// Errors kam hote hain.

// 74. Example
function welcome(user = "Guest") {
  console.log("Welcome " + user);
}

welcome();
welcome("Naveed");

// 75. Multiple default params possible hain.
function info(name = "Guest", age = 18) {
  console.log(name, age);
}

info();
info("Ali", 22);
