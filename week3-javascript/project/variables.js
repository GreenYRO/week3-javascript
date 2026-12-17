let message = "hello!";
message = 'world';
// console.log(message);

const chrismtas = '25.12.2026';

let favoriteFruit = 'strawberries';
let favoriteIceCream = "chocolate";
let favoriteProgrammingLanguage = 'JavaScript';

let numberOfDonuts = 12;
let pi = 3.14;

let veryLargeNo = 5433255462n;

let lovesCoding = true;

let favoriteColor;
// console.log(favoriteColor);

favoriteFruit = null;

const uniqueKey = Symbol();

let course1test = {
    name: 'JavaScript for Beginners',
    hours: 3
};

// let firstName = 'Andrei';
// console.log(typeof firstName);

// firstName = 100;
// console.log(typeof firstName);

// firstName = true;
// console.log(typeof firstName);

let course = {
    name: 'JavaScript for beginners',
    hours: 3
};
// console.log(course.name);

// course.name = "JavaScript Fundamentals"
// console.log(course.name);

// console.log(course['name']);
// course['name']= 'JavaScript 101';
// console.log(course['name']);

let property = 'hours';
// console.log(course[property]);

let productColors = ['blue', 'green'];

productColors[0]=42;

// console.log(productColors.length);

function sayHi(name) {
    console.log('Hi! ' +name);
}

// sayHi('Steven');

function multiply(num1, num2){
    return num1 * num2;
}

// console.log(multiply(2,2));

let points =100;
const customerType = points > 100 ? 'gold' 
: points<100 ?'silver' 
: 'close';
// console.log(customerType);

console.log(true || true);