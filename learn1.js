const accountid = 12;
let username = "shekhar";
var password = "123456"; // 'var' allows re-declaration, but it's not good practice.
var password = " 131425"; // This re-declares and re-assigns the password.

// let anotherPassword = "abc";
// let anotherPassword = "def"; // This would cause a SyntaxError: Identifier 'anotherPassword' has already been declared.

// accountid = 13; // This is correctly commented. It would cause a TypeError because constants cannot be reassigned.
username = "harry"; // 'let' variables can be reassigned.
 
console.table({
    "Account ID (const)": accountid, 
    "Username (let)": username, 
    "Password (var)": password
});
 

// `let`: The variable can be reassigned, but not re-declared in the same scope.
// `var`: The variable can be reassigned and re-declared. It's best to avoid `var`.
// `const`: The variable cannot be reassigned or re-declared.
// Why not use `var`? It has issues with block scope `{}` and function scope, which can lead to unexpected bugs.
// Always prefer `const`, and use `let` only when you know a variable needs to be reassigned.