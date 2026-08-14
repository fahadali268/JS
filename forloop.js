// odd numbers

// for(let i =5 ;i<=50;i = i+5){
//     console.log(i);
// }

// let arr1 = ['mango','apple','bananan','litchi','guvava'];
// for(let i=0;i<arr1.length;i++){
//     console.log(`${i} -> ${arr1[i]}`);
// }


let heroes = [
    ['spiderman','ironman','thor'],
    ['batman','wonderwomen','flash']
];
for(let i=0;i<heroes.length;i++){
    console.log(i,heroes[i]);
    for(let j=0;j<=heroes[i].length;j++){
        console.log(heroes[i][j]);
    }
}