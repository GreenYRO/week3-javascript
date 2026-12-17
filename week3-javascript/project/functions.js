// // Functions are the cornerstone in JavaScript serving as reusable functions.
// // There are different ways to create a function.
// // In this lesson we'll explore function-declaration syntax
// // and function-expresson syntax.

// // Function declaration syntax
// function sayHi() {
//     console.log('Hi');
// }

// sayHi();

// // Function expression syntax
// // End the curly braces with a semi-colon and utilize an anonymous function.
// const sayHello = function() {
//     console.log('Hello');
// };

// sayHello();

// const greeting = function sayBye() {
//     console.log('Bye');
// }

// greeting();

// // The function declaration syntax and function expression syntax
// // differ because of the concept of hoisting.
// // Hoisting is a process where the JavaScript engine moves all 
// // function declarations to the top of their enclosing scope.

// // With function declaration syntax, we can call/invoke a function 
// // before it is defined due to hoisting.

// add(2, 2);

// function add(num1, num2) {
//     return num1 + num2;
// }

// // Hoisting doesn't apply with function expression syntax,
// // so you cannot call/invoke a function before it is defined.

// let multiply = function(num1, num2) {
//     return num1 * num2;
// }

// multiply(2, 3);

// function multiply(num1, num2){
//     return num1 * num2;
// }

// console.log( multiply(2, 2) );

// // but if we were to call this function and only supply one argument

// console.log( multiply(2) ); // NaN

// // If we don't supply an argument, then that parameter will be assigned the value of undefined.

// // You could also pass in more arguments than there are parameter variables defined.
// // To access those arguments, you could use the built in arguments object.
// // Every function in JavaScript has access to a special function named arguments.
// // So we just need to iterate over the arguments object.

// function add(num1, num2) {
//     console.log(arguments);
//     let product = 1;
//     for (const num of arguments)
//         product *= num;

//     return product;
// }

// console.log( add(1, 2, 3, 4) );

// // Previously we covered the spread operator which is used for cloning objects in JavaScript.
// let course = {
//     name: 'JavaScript for Beginners',
//     duration: '3 hours'
// };

// let newCourse = { ...course };
// console.log('newCourse', newCourse);

// // So the spread operator allows us to easily copy properties and methods
// // from one object to another. Making a clone of the object.

// // We could also modify the properties for our own custom use.
// newCourse = { 
//     ...course,
//     name: 'JavaScript Pro'
// };

// console.log('newCourse', newCourse);

// // Now a similar syntax can be used in the context of functions.
// // So when we use, ..., in functions, we refer to it as the rest operator.
// // So unlike the spread operator which expands an array or object,
// // the rest operator allows us to gather a varying number of arguments
// // into a single array parameter.

// // This is particularly useful when we want a function 
// // to accept an indefinite number of arguments.

// // The name of the parameter doesn't matter.
// function multiply(...args) {
//     return args.reduce((accumulator, currentValue) => accumulator * currentValue, 1);
// }

// console.log( multiply(1, 2, 3, 4) ); // results in the value of 24

// // so the parameter numbers is an array containing a varying number of values
// // based on the arguments supplied
// function multiplier(multiplierValue, ...numbers) {
//     return numbers.map(number => number * multiplierValue);
// }

// console.log( multiplier(2, 1, 2, 3, 4) );

// // Default parameters enhance function flexibility.
// function writeCode(language) {
//     console.log(`Write code in ${language}`);
// }

// writeCode('JavaScript');
// writeCode('C#');

// // But what if we were to call writeCode() without any arguments
// // The parameter, language, would have the value of undefined by default.
// writeCode();

// // We can assign a default value to parameters,
// // ensuring that our function behaves predictably
// // even when specific arguments aren't provided.

// function writeProgram(language = 'JavaScript') {
//     console.log(`Write code in ${language}`);
// }

// // If you set a default parameter, then all parameters that follow
// // must also be assigned a default value.
// function codeDetails(language = 'JavaScript', tool = 'VS Code') {
//     console.log(`Writing code in ${language} using ${tool}`);
// }

// // This enables us to call/invoke our function with flexibility
// codeDetails();
// codeDetails('Python');
// codeDetails('C#', 'Visual Studio');

// function createUser(name, role = 'guest', status = 'active') {
//     console.log(`User: ${name}, Role: ${role}, Status: ${status}`);
// }

// createUser('Steven');
// createUser('Alice', 'admin', 'active');

// // Getters and setters within JavaScript, enhance how you interact with object properties.

// let course = {
//     name: 'JavaScript for Beginners',
//     duration: '3 hours',
//     details() {
//         return `${this.name} is ${this.duration}`;
//     }
// };

// console.log(`${course.name} is ${course.duration}`);

// console.log( course.details() );

// // By using getters and setters, these enable us to define custom logic
// // for reading and writing properties.
// // This enables us to use methods as if they were regular properties
// // as a means of encapsulation.
// // So they act like virtual properties.

// course = {
//     name: 'JavaScript for Beginners',
//     duration: '3 hours',
//     get details() {
//         return `${this.name} is ${this.duration}`;
//     },
//     set details(value) {
//         let parts = value.split(' is ');

//         this.name = parts[0];
//         this.duration = parts[1];
//     }
// };

// console.log( course.details );

// course.details = 'JavaScript Pro is 10 hours';

// console.log( course.details );

// // The powerful concept of error handling is needed for all JavaScript
// // applications that utilize backend APIs.

// // This is done through try-catch blocks.



// let course = {
//     name: 'JavaScript for Beginners',
//     duration: '3 hours',
//     get details() {
//         return `${this.name} is ${this.duration}`;
//     },
//     set details(value) {
//         if (typeof value !== 'string') {
//             // Here we are throwing an exception.
//             throw new Error(`Vallue, ${value} is not a string`);
//         }

//         let parts = value.split(' is ');

//         this.name = parts[0];
//         this.duration = parts[1];
//     }
// };

// // Using try-catch blocks enable us to catch possible exceptions 
// // so that we can gracefully handle errors without our programs crashing/terminating.
// try {
//     // Within try blocks, would place code that could potentially throw exceptions.
//     course.details = 42;
// } catch (e) {
//     console.log(`Caught an error: ${e.message}`);
// }

// // Global scope, so a variable declared outside any function block or conditional
// // has a global scope. 
// // Meaning that it is accessible from any part of the code after its declaration.

// // This variable is declared in the global scope.
// const name = 'Steven';
// console.log(name);

// // Local scope refers to variables declared within blocks, functions, or conditionals.
// // So these variables are only accessible within the confines
// // of their curly braces.

// {
//     let lastName = 'Garcia';
//     console.log(lastName);
// }

// // however we can't access the variable, lastName, outside of the code block

// function greet() {
//     // So the variable, message, is a local variable
//     const message = 'Hello World';
    
//     console.log(message);
// }

// greet();

// can't access the variable, message, outside of the function block

// The differences between the let and var keyword are a commonly asked interview question.
// In JavaScript versions prior to ES6 (ECMAScript 2015), the var keyword was used to declare variables.

// The var keyword is function-scoped. Meaning that it is available anywhere within a function.
function display() {
    for (var i = 0; i < 5; i++) {
        console.log(i);
    }

    // we can still access the variable, i, outside of the block it is defined in
    console.log(i);
}

// The let keyword introduces block-scoping to JavaScript.
// This means that a variable declared with let, is only accessible within the block it's defined in.

function displayNumbers() {
    for (let i = 0; i < 5; i++) {
        console.log(i);
    }

    // we cannot access the variable, i, outside of the block it is defined it
    // since we declared it with the let keyword and it is therefore, block-scoped

    // if we tried to access it, then it would result in a ReferenceError
    // console.log(i);
}