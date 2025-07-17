 /* console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);
console.log(2%2);       
console.log(2**2);      // exponentiation operator
console.log(2+2*3);    // operator precedence  */

let str = "heloo"
let str2 = "world"
let str3 = str + str2;
console.log(`${str3}` ); // concatenation of strings

// console.log("1 2 3 4\n5");
// console.log("1", "2", "3", "4\n5");
// console.log("1 2 3 4", "\n5");
// console.log("1 2 3 4"); 
// console.log("5");

// console.log("1 - " + (1 * 1));
// console.log("2 - " + (2 * 2));
// console.log("3 - " + (3 * 3));
// console.log("4 - " + (4 * 4));
// console.log("5 - " + (5 * 5));


const name = "Harry";
const age = 25;
console.log(`Hello, my name is ${name} and I'm ${age} years old.`);

// convert a string to an integer we can use the parseInt() function
const numStr = "123";
const num = parseInt(numStr);
console.log(num); // 123

// convert a string to a float we can use the parseFloat() function
const floatStr = "123.45";
const floatNum = parseFloat(floatStr);
console.log(floatNum); // 123.45

//Stops at the first non-numeric character
// Returns the integer part (no decimals)
// Returns NaN if it can't parse a number
console.log(parseInt("123abc")); // 123