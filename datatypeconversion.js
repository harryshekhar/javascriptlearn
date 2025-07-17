let score = "33abc"

console.log(typeof score);
console.log(typeof(score));

let valueinNumber = Number(score);
console.log (typeof valueinNumber);


console.log(valueinNumber);

// when we convert a number and string boolen null boolean undefined 
// the following conversions occur:
// "33" => 33
// "33abc" => NaN
// "abc" => NaN
// null => 0
// undefined => NaN
// true => 1

let imlogin = 1;

let booleanlogin = Boolean(imlogin);
console.log(booleanlogin);
// in boolean
// "" => false
// string => true
 