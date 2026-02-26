const number = [40,45,65,20,12,78,95]
const maxNumber = Math.max(...number) // (...) this is spread operator এটি array থেকে প্রতিটা element কে নরমাল সংখায় কনভার্ট করল।
console.log(maxNumber); //return 95

const params = [10,20,30];
function sum(x,y,z){
    return x+y+z;
} console.log(sum(...params)); //return 60 

const arr1 = [1,2,3];
const arr2 = [...arr1]; // (...) spread operator এর কারনে arr1 আর arr2 আলাদা হয়েছে।
arr2.push(4);
console.log(arr1); //return [ 1, 2, 3]
console.log(arr2); //return [ 1, 2, 3, 4 ]

const myArray1 = [10,20,30];
const myArray2 = [...myArray1,80];
console.log(myArray1); //return [ 10, 20, 30 ]
console.log(myArray2); //return [ 10, 20, 30, 80 ]

//spread operator এর কারনে array এর reference change হয়ে যায়।

const person = {name:'Raima',Age:23};
const person1 = {...person, salary:30000, Profession: 'SoftWere Developer'};
console.log(person);
console.log(person1);