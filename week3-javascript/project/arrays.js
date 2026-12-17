// const numbers = [5,4,3,2,1,3];

// // numbers.push(7, 8, 9);

// // numbers.unshift(25,24);

// // numbers.splice(1, 0, 25, 24);

// // console.log(numbers);

// const indexOfThree = numbers.indexOf(3);
// // console.log(indexOfThree);

// const lastIndexOfThree = numbers.lastIndexOf(3);
// // console.log(lastIndexOfThree);

// const indexOfTen = numbers.lastIndexOf(10);
// // console.log(indexOfTen);
// // console.log(numbers[indexOfTen]);

// // if(indexOfTen === -1){
// //     console.log('10 is not in the array');
// // }

// if(!numbers.includes(10)){
//     console.log('10 is not actually in the array')
// }

const employees = [
    {
        id: 1,
        name: 'Jim'
    },
    {
        id: 2,
        name: 'Michael'
    },
    {
        id: 3,
        name: 'Pam'
    },
];

// const employee = employees.find(function(e){
//     return e.name ==='Jim'
// });
const employee = employees.find((e) => e.name ==='Jim');
console.log(employee);

// function add(num1,num2){
//     return num1+num2;
// }

// const add = (num1,num2) => num1+num2;
