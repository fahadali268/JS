//Access first n numbers
let arr = [1,2,3,4,5,6];
let n = 3;
let fin_arr = arr.slice(0,n);
console.log(fin_arr);

//Acess last n numbers
let arr1 = [2,3,4,5,6];
let n1 = 3;
let rev_arr = arr1.slice(arr1.length-n1);
console.log(rev_arr);

//Check String exists
let str = "Hello";
if(str.length == 0){
    console.log("String Not exists");
}
else{
    console.log("String Exists");
}

//check char is lowercase
let char = "FaHaD"
let check = 2;
if(char[check]==char[check].toLowerCase()){
    console.log("char is in lower case");
}else{
    console.log("char is not in lower case");
}

//check element exists in array
let a = ["hello",1,56,64,"world",22];
let exist = 56;
if(a.indexOf(exist) != -1){
    console.log("Element exist");
}else{
    console.log("Element not exist");
}

//template literals
let str1 = prompt("please enter a string: ");
console.log(`originalstring=${str1}`);
console.log(`string without spaces=${str1.trim()}`);