//1. Variables (let, const, var)

//Q1
//let, const, aur var mein difference likho.

//var : Variable can be re-declared & updated. A global scope variable.
//let : Variable cannot be re-declared but can be updated. A block scope variable.
//const : Variable cannot be re-declared or updated. A block scope variable.

//Q2
//Ek variable userName banao aur usme apna naam store karo. Console mein print karo.

// let userName = 'Naveed';
// console.log(userName);

//Q3
//const variable ko dubara value assign karne par kya error aata hai?

// const age = 20

// age = 25

//TypeError: Assignment to constant variable.

//Q4
//Output predict karo:

var a = 10;

var a = 20;

console.log(a);

// 20

//Q5
//Konsi cheez mutable hai?
/*
const array
const string
const number
Explain.

const array = mutable(array k element ko change kr skte hein lkn direct array k variable name change nh kr skte)
const string = immutable(string ko change nh kr skte lkn nayi string assign kr skte he)
const number = immutable(number ko change nh kr skte lkn nayi value assign hoti ha)

Q6*/
//Aisa code likho:

name = "Naveed";

age = 23;

city = "Karachi";

console.log(`My name ${name} i am ${age} years old & I live in ${city}`);

//2. String Methods

//Q1
//.toUpperCase() aur .toLowerCase() kya karte hain?

//.toUpperCase()
// String ko CAPITAL letters mein convert karta hai.
// .toLowerCase()
// String ko small letters mein convert karta hai.

let str1 = "naveed";
let str2 = "NAVEED";

console.log(str1.toUpperCase());
console.log(str2.toLowerCase());

//Q2
//Output predict karo:

let str = "javascript";

console.log(str.slice(0, 4));

//java

//Q3
//Ek string "Muhammad Hasan" mein se "Hasan" extract karo using slice().

let nam = "Muhammad Hasan";
console.log(nam.slice(9));

/*
Q4
.charAt() aur indexing mein kya difference hai?

[] → modern, fast, undefined deta hai
.charAt() → old, safe empty string deta hai


Q5
User ka naam "hAsAn" ho to usko proper lowercase mein convert karo.

Expected:

hasan*/

let stri = "hAsAn";
console.log(stri.toLowerCase());

// Q6
// Ek paragraph ko words array mein convert karo using split().

// "My name is Hasan"

let para = "My name is Hasan";
console.log(para.split(""));

// 3. Arrays

// Q1
// Array kya hota hai?

// array aik data structure hota jo multiple values ko aik hi variable m store krta h

// Q2
// Ek fruits array banao jisme 5 fruits hon.

let fruits = ["mango", "banana", "litchi", "orange"];
console.log(fruits);

// Q3
// push() aur pop() kya karte hain?

// Push( ) : add to end
// Pop( ) : delete from end & return

// Q4
// Output predict karo:

// let arr = ["a","b","c"]

// arr.splice(1,1,"z")

// console.log(arr)

["a", "z", "c"];

// Q5
// Ek array ka first aur last element print karo.

let arr = ["a", "b", "c", "d", "e"];
console.log(arr[0], arr[4]);

// Q6
// Nested array mein "orange" access karo:

let froots = [["apple"], ["banana", "orange"]];

console.log(froots[1][1]);

let alp = [1, 2, 3, 4, 5, 6];
console.log(alp.slice());

/*
4. Array Methods

Q1
slice() aur splice() mein difference likho.

Slice( ) : returns a piece of the array
Splice( ) : change original array (index se, remove, replace) 



Q2
Ek array mein "Ali" add karo index 2 par using splice().*/

let names = ["Muhammad", "Naveed", "Hussain", "Ahmed"];
names.splice(2, 0, "Ali");
console.log(names);

// Q3
// Array mein se 2 elements remove karo using splice().

let arri = ["a", "b", "c", "d", "e"];
arri.splice(1, 2, "z");
console.log(arri);

// Q4
// Output predict karo:

let arry = [1, 2, 3, 4];

console.log(arry.slice(1, 3));
[2, 3];

// Q5
// shift() aur unshift() kya karte hain?

// Unshift( ) : add to start
// shift( ) : delete from start & return

// Q6
// Ek students array ki copy banao using slice().

let students = ["Ali", "Sara", "Ahmed", "Zain"];

let copy = students.slice();

console.log(copy);

/*
5. Objects

Q1
Object kya hota hai?

object aik data type h ya data structure jo key-value pairs m data store krta h.

Q2
Ek student object banao:

name
age
email*/

let student = {
  yourName: "naveed",
  age: 23,
  email: "******@gmail.com",
};

// Q3
// Object ki property access karne ke 2 tareeqe likho.

console.log(student.email);
console.log(student["age"]);

/*
Q4
Output predict karo:

let user = {

name : "Hasan"

}



console.log(user.age)

undefined


Q5
Object mein new property add karo:

city : "Karachi"*/

let info = {
  phone: 12333,
  country: "pakistan",
};
info.city = "karachi";
console.log(info);

// Q6
// Ek object ka pura intro print karo:

// My name is Hasan and my age is 21

console.log(`My name is ${student.yourName} & my Email is ${student.email}`);

// 6. Data Types

// Q1
// Primitive data types konsay hain?

//Primitive Types : Number, String, Boolean, Undefined, Null, BigInt, Symbol

/*
Q2
Reference data types konsay hain?

array, object, function.


Q3
undefined aur null mein difference?

undefined: Jab variable declare ho lekin value assign na ho.
null : jab variable ki value empty ho

Q4
Output predict karo:

let a

console.log(a)

//undefined


Q5
Check karo type kya hoga:

typeof []

typeof {}

typeof null
 
object

Q6
Boolean variable banao aur usko toggle karo.*/

let isOn = true;

console.log(isOn);

isOn = !isOn;
console.log(isOn);

isOn = !isOn;
console.log(isOn);

/*7. Conditional Statements

Q1
if else kab use hota hai?
jab kisi condition ke true ya false k hisab se different code execute karna ho.


Q2
Agar number even ho to "Even" print karo warna "Odd".*/

let nmb = 5;
if (nmb % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// Q3
// Positive / Negative / Zero checker banao.

let number = 3;
if (number < 0) {
  console.log("Negative");
} else if (number === 0) {
  console.log("Zero");
} else {
  console.log("Positive");
}

// Q4
// Output predict karo:

let num = 5;

if (num > 2) {
  console.log("A");
} else {
  console.log("B");
}

// Output
// A

// Q5
// Ek login system banao:

// email === "admin@gmail.com"

// password === "123"

// To "Login Success" print ho.

let email = "admin@gmail.com";
let password = "123";

if (email === "admin@gmail.com" && password === "123") {
  console.log("Login Success");
} else {
  console.log("Login Failed");
}

// Q6
// Nested if ka real-world example do.

let enterPin = 1234;
let correctPin = 1234;
let accountBalance = 5000;
let withdrawAmount = 3000;

if (enterPin === correctPin) {
  console.log("Correct Pin");
  if (accountBalance >= withdrawAmount) {
    console.log("your withdraw is processing");
  } else {
    console.log("Insufficient Balance");
  }
} else {
  console.log("Invalid Pin");
}

// 8. Switch Statement

// Q1
// Switch statement kyun use karte hain?
// Jab ek variable ki multiple values check karni hon to switch use karte hain.

// Q2
// Weekday checker banao.

let day = "monday";
switch (day) {
  case "monday":
    console.log("Weekday");
    break;

  case "tuesday":
    console.log("weekday");
    break;

  default:
    console.log(Weekeneds);
}


// Q3
// Browser tab switch system banao:

// home
// about
// setting
const browser = "about";

switch (browser) {
  case "home":
    console.log("home");
    break;
  case "about":
    console.log("about");
    break;
  case "setting":
    console.log("setting");
    break;

  default:
    console.log("whatever");
    break;
}

/*
Q4
Output predict karo:

let day = "Friday"



switch(day){

case "Friday":

console.log("Holiday")

break



default:

console.log("Working Day")

}

Holiday

Q5
Switch aur if-else mein difference?

If-Else: Multiple aur complex conditions check karne ke liye use hota hai.
Switch: Ek hi variable ki multiple fixed values check karne ke liye use hota hai.

Q6
Calculator banao using switch:

+

-

*

/
*/
let num1 = 20;
let num2 = 10;
let process = "/";

switch (process) {
  case "+":
    console.log(`Addition: ${num1 + num2}`);
    break;
  case "-":
    console.log(`Subtraction: ${num1 - num2}`);
    break;
  case "*":
    console.log(`Multiply: ${num1 * num2}`);
    break;
  case "/":
    console.log(`Addition: ${num1 / num2}`);
    break;

  default:
    break;
}

/*
9. Loops

Q1
Loop kya hota hai?

aik kaam ko bar bar repeat krane k lye loop k use krte hein

Q2
1 se 10 tak numbers print karo using for loop.*/

for (let i = 0; i < 10; i++) {
  console.log(i);
}

// Q3
// Even numbers print karo 1 se 20 tak.

for (let i = 0; i < 20; i++) {
  if (i%2 === 0) {
    console.log(i);
    
  }
  
}

/*Q4
Output predict karo:

for(let i = 0; i < 3; i++){

console.log(i)

}
012

Q5
Ek array ke tamaam elements print karo using loop.*/

let arrr = ["a", "b", "c", "d", "e", "f", "g", "h"];
for (let i = 0; i < arrr.length; i++) {
  console.log(arrr[i]);
  
}

// Q6
// Nested loop kya hota hai? Real example do. 

// jb aik loop k ander doosra loop chalate isse nested loop kehte hein.
//example

let brand = ["Tesla", "Honda"]
let features = ["Electric", "Hybrid"]

for (let i = 0; i < brand.length; i++) {
  console.log(`Brand: ${brand[i]}`);
  
  for (let j = 0; j < features.length; j++) {
    console.log(`Featurse: ${features[j]}`);
    
  }
}


/*10. Nested Arrays + Nested Loops

Q1
Nested array kya hota hai?
Jab ek array ke andar doosra array ho
usay Nested Array kehte hain.

Q2
Output predict karo:

let arr = [[1,2],[3,4]]

console.log(arr[1][0])*/

3


// Q3
// 2D fruits array ke tamaam fruits print karo.

let items = [
  ["apple", "banana"],
  ["mango", "orange"],
  ["grapes", "watermelon"]
];

for (let i = 0; i < items.length; i++) {
  for (let j = 0; j < items[i].length; j++) {
    console.log(items[i][j]);
  }
}

// Q4
// Ek multiplication table banao using nested loop.

for (let i = 1; i <+ 10; i++) {
  console.log(`table: ${i}`);
  
  for (let j = 1; j <= 10; j++) {
    console.log(`${i} * ${j} = ${i*j}`);
    
  }
  
}

// Q5
// Rows aur columns ka concept explain karo.

/*
[
 [1,2,3],
 [4,5,6]
]

Rows = 2
Columns = 3

Row = Horizontal
Column = Vertical
*/

// Q6
// Ye output generate karo:

// *

// **

// ***

// ****

// using nested loop.

for (let i = 1; i <= 4; i++) {
  let stars = "";

  for (let j = 1; j <= i; j++) {
    stars += "*";
  }

  console.log(stars);
}