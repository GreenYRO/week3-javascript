// let priceOfChocolate = 1.99;
// let hasAmountInCash = 3;

// const canBuyChocolate = hasAmountInCash >= priceOfChocolate;
// const restChoco = hasAmountInCash - priceOfChocolate;

// if (canBuyChocolate){
//     console.log('Enjoy your Purchase' + ' Iar Restul e : ' + restChoco)
// } else{
//    console.log('Sorryou you do not have enough');
// }


// let hour = 10.55;

// if(hour>=6 && hour <= 12){
//     console.log("serving breakfeast")
// }
// else if(hour >=12 && hour <=14){
//     console.log('serving launch')
// }
// else {
//     console.log('serving dinner')
// }

let job ='Designer';

// if (job === 'software developer'){
//     console.log('Writes Code');
// }
// else if (job === 'Designer'){
//     console.log('Makes user interface docs');
// }
// else if(job ==='Cloud Enginner'){
//     console.log('Manages and deploys cloud resources');
// }
// else{
//     console.log("works with customers directly")
// }

// switch(job){
//     case 'Software Developer':
//         console.log('Writes Code');
//         break;
//     case 'Designer':
//         console.log('Makes user interface docs');
//         break;
//     default:
//         console.log('works with customers directly')
// }

// let numbers = [1, 2, 3, 4, 5, 6, 7];

// let idx =0;
// let lengthOfArray = numbers.length;

// console.log(numbers[idx]);
// console.log(numbers[idx++]);
// console.log(numbers[idx++]);
// console.log(numbers[idx++]);
// console.log(numbers[idx++]);
// console.log(numbers[idx++]);
// console.log(numbers[idx++]);
// console.log(numbers[idx]);

// for(let idx =0; idx<numbers.length; idx++)
// {
//     console.log(numbers[idx]);
// }

// for (let num=0; num<100; num++){
//     console.log(num);
// }

// let idx = 0;
// while(idx < numbers.length){
//     console.log(numbers[idx]);

//     idx++;
// }

// let sum = 0;
// while(true){
//     console.log('loop');
//     sum ++;

//     if (sum===10)
//         break;
// }

// let i=0;

// do {
//     console.log(i);
//     i++;
// } while (i<10);

// const course = {
//     name: 'JavaScript for Beginners',
//     duration: 3,
//     sections: 7
// }

// // console.log(course.name);
// // console.log(course['duration']);
// // console.log(course.sections);

// for(const key in course){
//     console.log(course[key]);
// }

// let numbers = [1, 2, 3, 4, 5];

// // for(let idx = 0; idx <numbers.length; idx++){
// //     console.log(numbers[idx]);
// // }

// for(let element of numbers){
//     console.log(element);
// }

// for (let i=0; i<10; i++){
//     if (i === 5){
//         break;
//     }
//     console.log(i);
// }

// let i=0;
// while(i<10){
//     if(i === 5){
//         break;
//     }
//     console.log(i);
//     i++;

// }

// let i = 0;
// do{
//     if (i===5){
//         break;
//     }
//     console.log(i);
//     i++;
// }while(i<10);

// const obj = { a: 1, b : 2, c : 3};
// for(let key in obj){
//     if (key === 'b'){
//         break;
//     }
//     console.log(obj[key]);
// }

// const arr = [1,2,3,4,5];
// for(let element of arr){
//     if(element === 3){
//         break;
//     }
//     console.log(element);
// }



// for (i=0;i<10; i++){
//     if(i %2 === 0){
//         continue;
//     }
//     console.log(i);
// }

// let i=0;
// while(i<20){
//     i++;
//     if( i% 2 ===0){
//         continue;
//     }
//     console.log(i);
// }

// let i=0;
// do{
//     i++
//     if(i%2 === 0){
//         continue;
//     }
//     console.log(i);
// }while(i<10);

// const obj = { a:1 , b:2 ,c:3 , d:4};
// for(let key in obj){
//     if(obj[key] %2 === 0){
//         continue
//     }
//     console.log(obj[key]);
// }

// const arr = [1,2,3,4,5];
// for(let element of arr){
//     if (element %2 ===0){
//         continue;
//     }
//     console.log(element);

// }

function maxNum(num1, num2){
    return num1 >= num2 ? num1 : num2;
}
console.log(maxNum(2,1));

function fizzBuzz(num){

if((num % 3 === 0 && num % 5 === 0))
    console.log("fizzbuzz")
else if(num % 5 === 0)
    console.log("buzz")
else if(num % 3 === 0)
    console.log('fizz')
else
    console.log('Neither -no luck')
}


fizzBuzz(15);
fizzBuzz(9);
fizzBuzz(10);
fizzBuzz(7);

function evenArray(arr){
    
    for(let i=0;i < arr.length; i++ ){
        if (arr[i] %2 ===0){
            console.log(arr[i]);
        }
    };

}

evenArray([1,2,3,4,5,6,7,8,9,10]);

function unevenArray(arr){
    
    for(let i=0;i < arr.length; i++ ){
        if (arr[i] %2 != 0){
            console.log(arr[i]);
        }
    };

}

unevenArray([1,2,3,4,5,6,7,8,9,10]);
