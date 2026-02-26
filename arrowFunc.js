//function declaration
function add(x,y){
    return x+y;
} console.log(add(10,20));

//arrow function
const add2 = (num1,num2) => num1+num2; 
console.log(add2(50,100)); // return 150

const multiply = (a,b,c,d) => (a*b*c*d);
console.log(multiply(1,2,3,4));

const getPI = () => Math.PI;
console.log(getPI());

//multi line 
const doMath=(x,y) =>{
    const sum = (x+y);
    const mult = (x-y);
    const total = sum*mult;
    return total;
} 
console.log(doMath(5,10));