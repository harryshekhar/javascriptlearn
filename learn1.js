const accountid = 12;
let username = "shekhar";
let password = "123456"; // 'let' variables can be reassigned, but not re-declared.
password = "131425"; // Reassign the password without re-declaring it.

// let anotherPassword = "abc";
// let anotherPassword = "def"; // This would cause a SyntaxError: Identifier 'anotherPassword' has already been declared.

// accountid = 13; // This is correctly commented. It would cause a TypeError because constants cannot be reassigned.
username = "harry"; // 'let' variables can be reassigned.
 
console.table({
    "Account ID (const)": accountid, 
    "Username (let)": username, 
    "Password (let)": password
});
 

// `let`: The variable can be reassigned, but not re-declared in the same scope.
// `const`: The variable cannot be reassigned or re-declared.
// `var`: The variable can be reassigned and re-declared, but it's best to avoid it because of function-scope quirks.
// Always prefer `const`, and use `let` only when you know a variable needs to be reassigned. Avoid `var` unless you specifically need its behavior.
