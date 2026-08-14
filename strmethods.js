// let arr1 = [2,4,5,6,9,0];
// let n = prompt("Enter n value: ");
// let res = arr1.slice(0,n);
// console.log(res);


// let arr1 = [2,4,5,6,9,0];
// let n = prompt("Enter n value: ");
// let res = arr1.slice(-n);
// console.log(res);


// let str1 = prompt("Enter a string");
// if(str1 == 0){
//     console.log("String is empty");
// }
// else{
//     console.log("String is not empty");
// }

let str2 = "MohdFahadAli";
let idx = 4;
if(str2[idx] == str2[idx].toLowerCase()){
    console.log("LowerCase");
}
else{
    console.log("UpperCase");
}


let arr2 = ["MohdFahad",21,"CSE",8.97];
let tar = 21;

if(arr2.indexOf(tar) != -1){
    console.log("Element exists in the array");
}else{
    console.log("Element does not exist in the array");
}