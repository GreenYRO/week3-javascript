# Week 3: JavaScript course notes

Notes on the [JavaScript Course for Beginners](https://www.youtube.com/watch?v=Zi-Q0t4gMC8) by Steven Garcia (freeCodeCamp.org, 3 h 36 min). They follow the seven sections of the video, with one entry per lesson and a short runnable example for each section.

> These reference notes were compiled with Claude (AI) from the course's lesson list and the instructor's published notes, and every code result in them was run in Node.js 22. The exercise text (`exercises.md`) and the checker (`check.js`) also come from Claude. The solutions in `practice.js` do not: those are written by hand.

| # | Section | Video |
| --- | --- | --- |
| 1 | Getting started | 0:00:00 to 0:07:46 |
| 2 | Variables | 0:07:46 to 0:32:31 |
| 3 | Operators | 0:32:31 to 0:56:31 |
| 4 | Control flow | 0:56:31 to 1:35:55 |
| 5 | Objects | 1:35:55 to 2:14:03 |
| 6 | Arrays | 2:14:03 to 3:01:21 |
| 7 | Functions | 3:01:21 to 3:35:37 |

## 1. Getting started

- **What is JavaScript?** The programming language that runs in every web browser. HTML gives a page its structure, CSS its look and JavaScript its behavior. With Node.js the same language also runs outside the browser.
- **Setting up the Development Environment.** A code editor and a way to run the code are enough. `node file.js` runs a file with Node.js, and the Console tab in a browser's developer tools (F12) runs single lines.
- `console.log(value)` prints a value. It is the basic tool for checking what code does.

## 2. Variables

- **Variables.** `let` creates a variable and `=` assigns a value. Doing both on one line is called initialization. A variable with no value yet holds `undefined`. `var` is the older keyword (see section 7).
- **Constants.** `const` is for a value that will not be reassigned. Reassigning it throws `TypeError: Assignment to constant variable.` Fixed values are often named in capitals, like `MAX_USERS`.
- **Primitive Types.** JavaScript has eight types. Seven are primitives: string, number, bigint, boolean, undefined, null and symbol. The eighth is object. Strings use single quotes, double quotes or backticks. One number type covers integers and decimals. `undefined` means no value was assigned, and `null` means empty on purpose. `typeof` returns the type as a string, with one old quirk: `typeof null` is `'object'`.
- **Dynamic Typing.** The type belongs to the value, not to the variable, so one variable can hold a string now and a number later. Statically typed languages such as Java and C# do not allow that.
- **Objects.** An object groups related values as key-value pairs inside `{ }`. A property is read or changed with dot notation (`user.name`) or bracket notation (`user['name']`). Brackets are needed when the key is stored in a variable.
- **Arrays.** An array is an ordered list inside `[ ]`. Positions (indexes) start at 0 and `length` gives the number of elements. An array is an object, so `typeof []` is `'object'`.
- **Functions.** A function is a named block of code that runs when it is called. Parameters are the names in the definition, and arguments are the values passed in the call.
- **Types of Functions.** A function either performs an action or calculates and returns a value. A function without `return` gives back `undefined`.

```js
let city;                          // declared, no value yet
console.log(city);                 // undefined
city = 'Brasov';
const MAX_USERS = 50;              // MAX_USERS = 51 would throw a TypeError

let ref = 'A-7';
console.log(typeof ref);           // string
ref = 7;                           // same variable, new type
console.log(typeof ref);           // number
console.log(typeof null);          // object

const user = { name: 'Ana', level: 3 };
const key = 'level';
console.log(user.name, user[key]); // Ana 3

const colors = ['red', 'green'];
console.log(colors[0], colors.length);   // red 2

function area(width, height) {
    return width * height;
}
function forgot(width, height) {
    const result = width * height; // calculated, never returned
}
console.log(area(2, 3));           // 6
console.log(forgot(2, 3));         // undefined
```

## 3. Operators

- **Intro to Operators.** An operator combines values into an expression, and an expression is any code that produces a value.
- **Arithmetic Operators.** `+`, `-`, `*`, `/`, `%` (remainder) and `**` (power). `++` and `--` add or subtract 1. Written after the variable (`n++`), the expression gives the old value. Written before (`++n`), it gives the new one.
- **Assignment Operator.** `=` stores a value and does not compare. `+=`, `-=`, `*=` and `/=` calculate and store back in one step.
- **Comparison Operators.** `>`, `>=`, `<` and `<=` give `true` or `false`.
- **Equality Operators.** `===` (strict) is true only when the type and the value both match. `==` (loose) first converts both sides to the same type, which is called type coercion, so `2 == '2'` is true. The safe habit is `===` and `!==`.
- **The Ternary Operator.** `condition ? valueIfTrue : valueIfFalse` picks one of two values in a single expression.
- **Logical Operators.** `&&` (and), `||` (or), `!` (not) and `??` (nullish coalescing).
- **Logical Operators with Non-booleans.** `||` returns the first truthy operand. `&&` returns the first falsy operand, or the last one if none is falsy. Both stop as soon as the result is known (short-circuit evaluation). The falsy values are `false`, `0`, `''`, `null`, `undefined` and `NaN` (plus `0n`), and everything else is truthy. `??` falls back only on `null` or `undefined`, so it keeps `0` and `''`.
- **Operator Precedence.** Multiplication and division run before addition and subtraction. Comparisons run before logical operators, and `&&` runs before `||`. Parentheses change the order and make it readable.

```js
console.log(17 % 5, 2 ** 3);       // 2 8
let n = 5;
console.log(n++, n);               // 5 6
console.log(++n, n);               // 7 7
n += 3;
console.log(n);                    // 10

console.log(2 == '2', 2 === '2');  // true false
console.log(true == '1');          // true

const stock = 0;
console.log(stock > 0 ? 'in stock' : 'sold out');   // sold out

console.log(true && false, true || false, !true);   // false true false
console.log('' || 'guest');        // guest
console.log('Ana' && 'Dan');       // Dan
console.log(0 || 10, 0 ?? 10);     // 10 0
console.log(null ?? 'default');    // default

console.log(2 + 3 * 4, (2 + 3) * 4);                // 14 20
console.log(true || false && false);                // true
console.log((true || false) && false);              // false
```

## 4. Control flow

- **If-Else Statements.** `if (condition) { } else if (other) { } else { }` runs the first block whose condition is true.
- **Switch-Case Statements.** `switch` compares one value against several `case` values with strict equality. Each case ends with `break`, otherwise execution continues into the next case. `default` runs when nothing matches.
- **For Loops.** `for (start; condition; step)` fits a known number of repetitions, such as walking an array by index.
- **While Loops.** `while (condition)` repeats as long as the condition holds. It fits when the number of repetitions is not known in advance.
- **Do-while Loops.** `do { } while (condition)` checks the condition after the body, so the body runs at least once.
- **Infinite Loops.** A loop whose condition never becomes false never ends and hangs the program. Every pass has to move toward the exit. Ctrl+C stops a stuck Node.js program.
- **For-in Loops.** `for (const key in object)` walks the keys of an object.
- **For-of Loops.** `for (const item of array)` walks the values of an array, with no index to manage.
- **Break and Continue.** `break` leaves the loop. `continue` skips to the next pass. In a `while` loop, a `continue` placed before the counter update skips the update and creates an infinite loop.
- **Exercise: Max of two numbers.** A function that takes two numbers and returns the larger one.
- **Exercise: FizzBuzz.** A function that returns `'FizzBuzz'` for a number divisible by 3 and 5, `'Fizz'` for 3 only, `'Buzz'` for 5 only, and the number itself otherwise. The combined check has to come first.
- **Exercise: Even and Odd Numbers.** Go through an array and pick out the even numbers, then the odd ones. `number % 2 === 0` tests for even.

The three exercises are numbers 6 to 9 in `exercises.md`.

```js
const hour = 15;
if (hour < 12) {
    console.log('morning');
} else if (hour < 18) {
    console.log('afternoon');      // afternoon
} else {
    console.log('evening');
}

const role = 'agent';
switch (role) {
    case 'admin':
        console.log('full access');
        break;
    case 'agent':
        console.log('tickets only');   // tickets only
        break;
    default:
        console.log('no access');
}

let line = '';
for (let i = 0; i < 3; i++) {
    line += i;
}
console.log(line);                 // 012

let tries = 0;
while (tries < 3) {
    tries++;
}
console.log(tries);                // 3

let runs = 0;
do {
    runs++;
} while (runs > 5);                // false at the first check
console.log(runs);                 // 1 (the body still ran once)

const ticket = { id: 7, status: 'open' };
let pairs = '';
for (const key in ticket) {
    pairs += key + '=' + ticket[key] + ' ';
}
console.log(pairs);                // id=7 status=open

let total = 0;
for (const price of [5, 10, 20]) {
    total += price;
}
console.log(total);                // 35

let odd = '';
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;     // skip even numbers
    if (i > 7) break;              // leave the loop
    odd += i;
}
console.log(odd);                  // 1357
```

## 5. Objects

- **Object Literals.** `{ }` with properties (data) and methods (functions stored on the object). Keeping data together with the functions that work on it is the idea behind encapsulation. Inside a method, `this` is the object the method was called on.
- **Factory Functions.** A normal function that builds and returns an object, so many objects of the same shape need no copy and paste. It is named in camelCase. `{ name, hours }` is shorthand for `{ name: name, hours: hours }`.
- **Constructor Functions.** A function named in PascalCase and called with `new`. `new` creates an empty object, runs the function with `this` set to that object, and returns it.
- **Objects are Dynamic.** Properties and methods can be added at any time and removed with `delete`. `const` only blocks reassigning the variable, not changing the object it points to.
- **The Constructor Property.** Every object has a `constructor` property that points to the function that created it. `{}` is shorthand for `new Object()`.
- **Functions are Objects.** A function can be stored in a variable and passed around, and it has properties of its own, such as `length` (the number of parameters).
- **Value vs Reference types.** Assigning a primitive copies the value. Assigning an object copies a reference, so both variables point to the same object and a change made through one shows through the other. Two separate objects with the same content are not equal with `===`.
- **Enumerating Properties of an Object.** `for...in` walks the keys. `Object.keys()`, `Object.values()` and `Object.entries()` return the keys, the values, or `[key, value]` pairs as arrays.
- **Cloning an Object.** `{ ...source }` (spread) or `Object.assign({}, source)` copies the properties into a new object, so changing the copy leaves the original alone.
- **Garbage Collection.** Memory is reserved when a value is created and freed automatically once nothing references it. There is no manual allocation or release as in C or C++.
- **The Built in Math Function.** `Math` holds helpers such as `round`, `floor`, `ceil`, `max`, `min`, `pow`, `sqrt` and `random` (a decimal from 0 up to, but not including, 1).
- **String Methods.** `includes`, `startsWith`, `endsWith`, `replace` (first match only), `trim`, `split`, `toLowerCase` and `toUpperCase`, plus `length` and access by index (`text[0]`). They return a new value and never change the original string.
- **Template Literals.** Backtick strings with `${expression}` placeholders (string interpolation), used in place of `+` concatenation.
- **The Date Object.** `new Date()` is the current moment. `new Date(0)` is 1 January 1970 UTC, since a date is stored as the milliseconds since that moment. In `new Date(2026, 0, 15)` the month counts from 0, so 0 is January. `getFullYear()`, `getMonth()` and `getTimezoneOffset()` read parts of a date.

```js
const dog = {
    name: 'Rex',
    speak() {
        return this.name + ' says woof';
    },
};
console.log(dog.speak());          // Rex says woof

function createCourse(name, hours) {   // factory function
    return { name, hours };
}
function Course(name, hours) {         // constructor function
    this.name = name;
    this.hours = hours;
}
const html = createCourse('HTML', 4);
const js = new Course('JavaScript', 3.5);
console.log(html.name, js.name);   // HTML JavaScript
console.log(js.constructor === Course, Course.length);   // true 2

js.level = 'beginner';             // added after creation
delete js.hours;                   // removed
console.log(Object.keys(js));      // ['name', 'level']
console.log(Object.entries(html)); // [['name', 'HTML'], ['hours', 4]]

let price = 10;
let oldPrice = price;              // copies the value
price = 12;
console.log(oldPrice);             // 10

const settings = { theme: 'dark' };
const alias = settings;            // copies the reference
const copy = { ...settings };      // new object, same properties
alias.theme = 'light';
console.log(settings.theme, copy.theme);              // light dark
console.log(settings === alias, settings === copy);   // true false

console.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1));   // 5 4 5
console.log(Math.max(3, 9, 4), Math.sqrt(49));        // 9 7
const dice = Math.floor(Math.random() * 6) + 1;       // whole number, 1 to 6
console.log(dice >= 1 && dice <= 6);                  // true

const email = '  Ana.Pop@Example.com ';
const clean = email.trim().toLowerCase();
console.log(clean, clean.length);  // ana.pop@example.com 19
console.log(clean.includes('@'), clean.startsWith('ana'));   // true true
console.log(clean.endsWith('.ro'), clean[0]);         // false a
console.log(clean.split('@'));     // ['ana.pop', 'example.com']
console.log(clean.replace('example', 'mail'));        // ana.pop@mail.com

const who = 'Ana';
console.log(`Hello ${who}, 2 + 2 is ${2 + 2}`);       // Hello Ana, 2 + 2 is 4

const day = new Date(2026, 0, 15); // month 0 is January
console.log(day.getFullYear(), day.getMonth());       // 2026 0
console.log(new Date(0).toISOString());               // 1970-01-01T00:00:00.000Z
```

## 6. Arrays

- **Introduction to Arrays.** An array is a list of elements, normally all of one type, with many built-in methods for changing, searching and transforming it.
- **Adding Elements.** `push` adds at the end, `unshift` at the start, and `splice(index, 0, item)` in the middle.
- **Finding Elements (Primitives).** `indexOf` and `lastIndexOf` return the position, or `-1` when the value is missing. `includes` returns `true` or `false`.
- **Finding Elements (Reference Types).** Objects are compared by reference, so `includes` and `indexOf` do not find an object by its content. `find` returns the first element for which a callback returns true (a predicate function), and `findIndex` returns its position.
- **Arrow Functions.** A shorter way to write a function: `(a, b) => a + b`. With a single expression and no braces, the result is returned automatically. With braces, `return` is needed.
- **Removing Elements.** `pop` removes from the end, `shift` from the start, and `splice(index, count)` from the middle. Each returns what it removed.
- **Emptying an Array.** Assign a new empty array (`list = []`, only possible with `let`), set `list.length = 0`, or call `list.splice(0, list.length)`. Calling `pop` in a loop also works but is slow on a large array.
- **Combining and Slicing Arrays.** `concat` joins arrays into a new one. `slice(start, end)` copies a part, with `end` not included. Neither changes the original. Objects inside the copies are still shared by reference.
- **Spread Operator.** `[...a, ...b]` combines arrays and `[...a]` copies one.
- **Iterating an Array.** `for...of`, or `forEach((item, index) => { })`.
- **Joining Arrays.** `join(separator)` turns an array into a string, and `split(separator)` does the reverse on a string. Methods can be chained one after another.
- **Sorting Arrays.** `sort()` sorts the array in place and compares elements as strings by default, so numbers and objects need a compare function. That function returns a negative number when `a` should come first, a positive number when `b` should, and 0 when they are equal. `reverse()` reverses the order in place.
- **Testing the Elements of an Array.** `every` is true when all elements pass the test, and `some` when at least one does.
- **Filtering an Array.** `filter` returns a new array with the elements that pass the test.
- **Mapping an Array.** `map` returns a new array with each element transformed. To return an object literal from an arrow function, wrap it in parentheses: `x => ({ value: x })`.
- **Reducing an Array.** `reduce((accumulator, current) => ..., initialValue)` folds the array into a single value, such as a sum.

```js
const nums = [3, 4];
nums.push(5);                      // end:    [3, 4, 5]
nums.unshift(1);                   // start:  [1, 3, 4, 5]
nums.splice(1, 0, 2);              // middle: [1, 2, 3, 4, 5]
console.log(nums);                 // [1, 2, 3, 4, 5]
console.log(nums.pop(), nums.shift());                // 5 1
console.log(nums.splice(1, 1));    // [3]
console.log(nums);                 // [2, 4]
console.log(nums.indexOf(4), nums.indexOf(9), nums.includes(2));   // 1 -1 true
console.log([{ id: 1 }].includes({ id: 1 }));         // false (two objects)

const users = [
    { id: 1, name: 'Ana', active: true, age: 31 },
    { id: 2, name: 'Dan', active: false, age: 24 },
    { id: 3, name: 'Ioana', active: true, age: 28 },
];
console.log(users.find(u => u.id === 2).name);        // Dan
console.log(users.findIndex(u => u.name === 'Ioana'));   // 2

const add = (a, b) => a + b;       // arrow function, result returned
console.log(add(2, 3));            // 5

const firstTwo = users.slice(0, 2).map(u => u.name);
console.log(firstTwo);             // ['Ana', 'Dan']
console.log([...firstTwo, 'Ioana'].join(', '));       // Ana, Dan, Ioana
console.log(firstTwo.concat(['Ioana']).length, firstTwo.length);   // 3 2
console.log('2026-12-16'.split('-').reverse().join('.'));   // 16.12.2026

let listed = '';
users.forEach((u, index) => {
    listed += index + ':' + u.name + ' ';
});
console.log(listed);               // 0:Ana 1:Dan 2:Ioana

console.log([10, 9, 1].sort());                       // [1, 10, 9]
console.log([10, 9, 1].sort((a, b) => a - b));        // [1, 9, 10]
const byAge = [...users].sort((a, b) => a.age - b.age);
console.log(byAge.map(u => u.name));                  // ['Dan', 'Ioana', 'Ana']

console.log(users.every(u => u.active), users.some(u => u.active));   // false true
console.log(users.filter(u => u.active).map(u => u.name));   // ['Ana', 'Ioana']
console.log(users.reduce((sum, u) => sum + u.age, 0));       // 83

const done = [1, 2, 3];
done.length = 0;                   // empties the array
console.log(done);                 // []
```

## 7. Functions

- **Function Declarations vs Expressions.** A declaration starts with the `function` keyword and a name. An expression stores a function, usually an anonymous one, in a variable: `const name = function () { };`.
- **Hoisting.** Function declarations are moved to the top of their scope before the code runs, so they can be called above the line that defines them. A function expression cannot be called before its line.
- **Arguments.** A missing argument leaves its parameter `undefined`. Extra arguments are not an error, and they are available in the built-in `arguments` object.
- **The Rest Operator.** `...name` as the last parameter collects the remaining arguments into an array. It is the mirror image of spread, which expands an array or object.
- **Default Parameters.** `function connect(host, port = 443)` uses the default when the argument is missing. Parameters with defaults go last, so the earlier ones can still be passed by position.
- **Getters and Setters.** `get` and `set` define a property that runs a function when it is read or assigned, so it looks like a plain property from outside.
- **Try and Catch.** `throw new Error('message')` raises an error. Code that may fail goes in `try { }` and the handling goes in `catch (error) { }`, where `error.message` holds the text. The program keeps running instead of crashing.
- **Local vs Global Scope.** A variable declared outside every block and function is global. One declared inside a block or function exists only there.
- **Let vs Var.** `let` and `const` are block-scoped. `var` is function-scoped, so a `var` declared inside a loop or an `if` is still visible after it.
- **The 'this' keyword.** `this` depends on how a function is called, not on where it is written. In a method call it is the object before the dot. In a plain function call it is the global object, or `undefined` in strict mode. Arrow functions have no `this` of their own and use the one from the surrounding code, so they are a poor fit for object methods. `bind(object)` returns a new function with `this` fixed to that object.

```js
console.log(double(4));            // 8 (the declaration is hoisted)
function double(n) {
    return n * 2;
}
const triple = function (n) {      // function expression
    return n * 3;
};
console.log(triple(4));            // 12

function multiply(a, b) {
    return a * b;
}
console.log(multiply(2));          // NaN (b is undefined)

function average(...numbers) {     // rest: the arguments as an array
    return numbers.reduce((total, n) => total + n, 0) / numbers.length;
}
console.log(average(2, 4, 6));     // 4

function connect(host, port = 443) {
    return `${host}:${port}`;
}
console.log(connect('example.com'));                  // example.com:443
console.log(connect('example.com', 8080));            // example.com:8080

const temp = {
    celsius: 20,
    get fahrenheit() {
        return this.celsius * 9 / 5 + 32;
    },
    set fahrenheit(value) {
        this.celsius = (value - 32) * 5 / 9;
    },
};
console.log(temp.fahrenheit);      // 68
temp.fahrenheit = 212;             // runs the setter
console.log(temp.celsius);         // 100

function parsePort(value) {
    if (typeof value !== 'number') {
        throw new Error('Port must be a number');
    }
    return value;
}
try {
    parsePort('abc');
} catch (error) {
    console.log(error.message);    // Port must be a number
}

function scopes() {
    if (true) {
        var a = 1;                 // function-scoped
        let b = 2;                 // block-scoped
    }
    return typeof a + ' ' + typeof b;
}
console.log(scopes());             // number undefined

const agent = {
    name: 'Ana',
    hello() {
        return 'Hi from ' + this.name;
    },
};
console.log(agent.hello());        // Hi from Ana

function describe() {
    return 'Agent: ' + this.name;
}
const describeAna = describe.bind(agent);   // this is fixed to agent
console.log(describeAna());        // Agent: Ana
```

## What the course does not cover

The course stays with the core language. It has no lessons on the DOM (reading and changing a web page from JavaScript), JSON, asynchronous code (promises, `async`/`await`, `fetch`) or the `class` syntax.
