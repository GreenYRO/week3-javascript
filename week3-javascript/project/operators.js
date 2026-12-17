// An expression in JavaScript is something that produces a value.
// An expression goes on the right side of our variable assignment.

// In JavaScript, we have different arithmetic operators.
// -, +, *, /, % 

// % is the modulo operator and it returns the remainder of division.

// console.log(2 + 2); // 4

// console.log(4 - 2); // 2

// console.log(2 * 2); // 4

// console.log(9 / 3); // 3

// console.log(10 % 2); // the remainder of 0

// console.log(3 ** 2); // 3^2 = 9 (raised to the power of)

// We also have shorthand (syntactic sugar) to increment or decrement a value
let a = 10;

a = a + 1;

a += 1;

// This will increment the value of a, and then return the previous value.
a++; 

// This will increment the value of a, and then return the updated value.
++a;

a -= 1;

a--;

--a;

// The assignmet operator is a single equal sign, =, which doesn't check for equality.
let programmingLanguage = 'JavaScript';

// Comparison operators include...
// >, greater than
// >=, greater than or equal to
// <, less than
// <=, less than or equal to

// The result of a comparison operator is a boolean value, true or false.
let num1 = 14;
let num2 = 10;

const isNum1Greater = num1 > num2;
// console.log('isNum1Greater', isNum1Greater);

const isNum1GreaterThanOrEqualTo = num1 >= num2;
// console.log('isNum1GreaterThanOrEqualTo', isNum1GreaterThanOrEqualTo);

const isNum1LessThan = num1 < num2;
// console.log('isNum1LessThan', isNum1LessThan);

const isNum1LessThanOrEqualTo = num1 <= num2;
// console.log('isNum1LessThanOrEqualTo', isNum1LessThanOrEqualTo);

// For checking for equality, we can do so through...
// Loose equality, which uses ==
// Strict equality, which uses ===

let a1 = 2;
let b = '2';

// Loose equality evaluates this comparison to be truthy.
// Loose equality doesn't check if the data types are the same.
// JavaScript will perform type coersion with loose equality, converting the data types to be the same before comparing
// console.log(a == b); // true

// Strict equality returns true if the data types are the same and the the values are the same.
// console.log(a === b); // false

// console.log(true == '1'); // true

// Stick to strict equality and use === for equality comparisons.

// In JavaScript, we have the ternary operator.
// It is a conditional operator that allows us to write cleaner code.
// This can be used when you need to perform a comparison and store values.

// Note: in this case you could just do 
// const canDrive = age >= 16; 
// but this is just to demonstrate the syntax of the ternary operator.

let age = 16;
const canDrive = age >= 16 ? true : false;
// console.log('canDrive', canDrive);

let points = 110;
const customerType = points > 100 ? 'gold' : 'silver';
// console.log('customerType', customerType);

// console.log(true || true) ; //true
// console.log(false || true); //true
// console.log(true || false); //true
// console.log(false || false); //false

let hasReservation = true;
let acceptWalkIns = false;

const hasAccessToTable = hasReservation || acceptWalkIns;
// console.log(hasAccessToTable);

//  console.log(true && true) ; //true
//  console.log(false && true); //false
//  console.log(true && false); //false
//  console.log(false && false); //false

 let age2 = 16;
 let hasCar = true;

 const canDriveReal = age>= 16 && hasCar;
//  console.log(canDriveReal);

let usersChosenColor ='blue';
let defaultColor = 'green';

const currentWebsiteColor = usersChosenColor || defaultColor;
// console.log(currentWebsiteColor)

let n = 5 + (5 *4);
console.log(n);
