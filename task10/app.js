//  Section 1: JavaScript Basics (1–5)
//A1
//JavaScript ek high-level, dynamic programming language 
// hai jo web pages ko interactive aur dynamic banati hai.

//A2
//1 web developement client side Browser m frontend k lye
//2 web developement server side browser m backend k lye
//3 mobile applications android developement k lye

//A3
//Browser mein JavaScript ko run karne ke liye har browser 
// //ke paas apna ek built-in engine hota hai jise JavaScript 
//Engine kehte hain.

//A4
//Javascript aik interpreter language h.

//A5
console.log("Hello world");

//----------------------------------------------------------++---------------------------------------------------------------------

//Section 2: Interpreter vs Compiler (6–10)
//A1
//Interpreter ek aisa program hota hai jo code ko line-by-line
//  execute karta hai Yeh poora program ek saath compile nahi karta

//A2
//Compiler ek program hota hai jo poore code ko ek saath machine code
//  mein convert karta hai, aur phir usay run kiya jata hai.

//A3
//JavaScript ko traditionally interpreter-based is liye kaha jata hai kyunki:
//Yeh browser mein line-by-line execute hoti hai

//A4
/*Difference 1:

Interpreter: line-by-line execute karta hai
Compiler: poora code ek saath compile karta hai

Difference 2:

Interpreter: slow hota hai
Compiler: fast hota hai*/

//A5
//C, C++

//----------------------------------------------------------++---------------------------------------------------------------------

//Section 3: Variables (var, let, const) (11–20)

//Variable ek container hota hai jisme data store kiya jata hai.

//var, let aur const mein difference yeh hai ke var purana hai aur
//global scoped hota hai, let block scoped hota hai but it can be change
//aur const block scoped hota hai aur iski value change nahi hoti.

//var ka scope function scope hota hai.

//let ka scope block scope hota hai.

//const ka use tab karte hain jab value change nahi karni hoti.

//const variable ko reassign nahi kar sakte.

//var x = 10; var x = 20; console.log(x); ka output 20 hoga.
//let y = 10; y = 15; console.log(y); ka output 15 hoga.
//const z = 5; z = 10; mein error aayega kyunki const ko reassign nahi kar sakte.

//----------------------------------------------------------++---------------------------------------------------------------------

//Section 4: Data Types (21–28)

//JavaScript mein 2 types ke data types hote hain: Primitive aur Non-Primitive.

//Primitive data types ke naam hain: string, number, boolean, null, undefined, symbol, bigint.

//string ek text data hoti hai jo quotes ke andar likhi jati hai, example: "Hello".

//number data type numeric values ke liye hota hai, jaise 10, 3.14.

//boolean ek logical data type hota hai jisme sirf do values hoti hain: true ya false.

//null ka matlab hota hai ke value intentionally empty hai, jabke undefined ka matlab hai ke 
// variable ko abhi value assign nahi hui.

//Object ek collection hota hai key-value pairs ka, jisme multiple values store hoti hain.

//Array ek special object hota hai jo multiple values ko ek list ki form mein store karta hai, example: [1, 2, 3].

//----------------------------------------------------------++---------------------------------------------------------------------

//Section 5: typeof (29–32)
//typeof operator kisi variable ya value ka data type check karta hai.

//typeof "Hello" ka output "string" hoga.

//typeof 123 ka output "number" hoga.

//typeof null ka output "object" hoga.

//----------------------------------------------------------++---------------------------------------------------------------------

//Section 6: Truthy & Falsy (33–37)

/*
Truthy value wo hoti hai jo boolean context mein true consider hoti hai (jaise if condition mein).

Falsy values ke examples hain: false, 0, "" (empty string), null, undefined, NaN.

if (0) { console.log("Yes"); } else { console.log("No"); } ka output "No" hoga.

if ("Hello") { console.log("True"); } ka output "True" hoga.

false, 0, "" — yeh sab falsy values hain.
*/

//----------------------------------------------------------++---------------------------------------------------------------------

 //Section 7: Operators (38–42)
/*
arithemetic operators names= addition, subtraction, division, multiplication, increment, decrement,
 modulus, Exponentiation

 let a = 5 + 3 * 2; console.log(a); ka output 11 hoga

 = assignment operator hota hai jo value assign karta hai, jabke == comparison operator hota hai jo 
 sirf value check karta hai.

 === ko hum tb use krte jb hume vlue aur value k type bh check krna hota h

 5=="5" k output true hoga.

 ----------------------------------------------------------++---------------------------------------------------------------------

 Section 8: Comparison Operators (43–45)

Comparison operators ke naam hain: equal to, equal to & type, not equal to, not equal to & type, less than, greater tha,
less than equal to, greter than equal to.

10 > 5 ka output true hoga.

10 === "10" ka output false hoga


----------------------------------------------------------++---------------------------------------------------------------------

Section 9: Logical Operators (46–48)

Logical Operators names = logical not, logical Or, logical &.

true && false ka output false hoga.

true || false ka output true hoga.


----------------------------------------------------------++---------------------------------------------------------------------

Section 10: Increment / Decrement (49–50)

let x = 5; x++; console.log(x); ka output 6 hoga.

let y = 5; console.log(++y); ka output 6 hoga.

*/