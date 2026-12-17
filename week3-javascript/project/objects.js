// // const dog = {
// //   name: "Max",
// //   breed: "Daschund",
// //   age: 5,
// //   weightInPounds: 12,
// //   eat: function () {
// //     console.log("Chomp!");
// //   },
// //   bark() {
// //     console.log("Woof!");
// //   },
// // };

// // const anotherDog = {
// //     name: 'Marley',
// //     breed: 'Chocolate Lab',
// //     age: 3,
// //     weightInPounds: 60,
// //     eat: function(){
// //         console.log('Chomp!');
// //     },
// //     bark(){
// //         console.log('Woof!');
// //     }
// // }

// function getDog(name, breed, age, weightInPounds) {
//   return {
//     name: name,
//     breed: breed,
//     age: age,
//     weightInPounds,
//     eat() {
//       console.log("Chomp!");
//     },
//     bark() {
//       console.log("Woof!");
//     },
//   };
// }

// // const anotherDog = getDog('Marley','Chocolate Lab',3,60);
// // const anotherDog2 = getDog('Albino','Beautiful',3,12);
// // console.log(anotherDog,anotherDog2);

// function Dog(name,breed,age,weightInPounds){
//     // this ={}
    
//     //add propertihsi to this
//     this.name = name;
//     this.breed = breed;
//     this.age = age;
//     this.weightInPounds = weightInPounds;

//     this.eat = function(){
//         console.log("Chomp!");
//     },
//     this.bark = function(){
//         console.log('Woof!')
//     };
// }

// const anotherDog = new Dog('Marley','Lab',3,60);
// // console.log(anotherDog);

// const person = {
//     name: 'Andrei'
// };

// // console.log(person);

// person.favoriteFood ='tacos';
// // console.log(person);

// person['favoriteIceCream'] = 'vanilla';
// delete person.favoriteIceCream;
// // console.log(person);

// person.eat = function(){
//     console.log('start eating');
// }
// // person.eat();

// // console.log(person.constructor);

// let newObj = {};

// function add(num1,num2){
//     return num1+ num2;
// }

// // const n = add;

// // console.log(n(2,2));

// // console.log(add.length);

// // function Programmer(name){
// //     this.name = name;
// //     this.writeCode = function(){
// //         console.log("code in JS")
// //     }
// // }

// // console.log(Programmer.length);

// const Programmer = new Function('name', `
//     this.name = name;
//     this.writeCode = function() {
//         console.log("code in js");
//     }
// `);

// const newProgrammer = new Programmer('Steven');
// newProgrammer.writeCode(); // code in js

// let a =10;
// let b = a;

// a = 20;

// console.log(a);
// console.log(b);

// let a={value:20};
// let b=a;

// a.value= 100;

// console.log(a);
// console.log(b);

// let numbers = [1,2,3,4,5];
// for(const elements of numbers){
//     console.log(elements);
// }

const dog = {
    name: 'Max',
    age: 5,
    eyeColor: 'blue'
};
// for(const key in dog){
//     console.log(dog[key]);
// }

const keys = Object.keys(dog);
// console.log(keys);

const values = Object.values(dog);
// console.log(values);

const entries = Object.entries(dog);
// console.log(entries);

// for (const key of Object.keys(dog)){
//     console.log(keys);

// }

// for (const value of Object.values(dog)){
//     console.log(value);
// }

// for(const entry of Object.entries(dog)){
//     console.log(entry)
// };

// let a = {value:10};
// let b= {...a};

// // Object.assign(b, a);
// b.value =20;

// console.log(a);
// console.log(b);

// const name = 'Andrei';
// console.log(typeof name);

// const anotherName = new String('joe');
// console.log(typeof anotherName);

let sentance = "A new sentance.";

const doesIncludeNew = sentance.includes('new');
// console.log(doesIncludeNew);

// console.log(sentance[3]);

let firstName = 'Steven';
let lastName = 'Das';

// let fullName = firstName + ' ' + lastName;

let fullName = `${firstName} ${lastName}`;
console.log(fullName);