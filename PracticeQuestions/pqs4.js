// * JS program to delete all occurrences of element ‘num’in a given array
// let arr = [1,2,4,5,3,2,6,7,4,3,1,3];
// let num = 3;

// for(let i=0;i<=arr.length;i++){
//     if(arr[i] == num){
//         arr.splice(i,1);
//     }
// }
// console.log(arr);

// ! counting the number of digits of the given number

// let number=287152;
// let count = 0;
// let copy = number;

// while(copy>0){
//     copy = Math.floor(copy/10);
//     count++
// }
// console.log(`The length of the ${number} is : ${count}`);


// * sum of the digit

// let num = 12345;
// let sum = 0;
// let n = num;

// while(n>0){
//     let lastdig = n%10;
//     sum += lastdig;    
//     n = Math.floor(n/10);
// }

// console.log(`The sum of ${num} is ${sum}`);

// * Factorial of number

// let num = Number(prompt("Enter a number: "));

// if (num < 0) {
//     console.log("Factorial is not defined for negative numbers.");
// } else {
//     let fact = 1;

//     for (let i = 1; i <= num; i++) {
//         fact = fact * i;
//     }

//     console.log("Factorial =", fact);
// }

//! largest number in the array

let arr = [1,2,4,7,2,5,3,9,2,4];
let largest = 0;

for(let i=0;i<=arr.length;i++){
    if(largest < arr[i]){
        largest = arr[i];
    }
}
console.log(largest);