// const {price,name,brand} = {name: 'iPhone', price: 800, brand: 'Apple'};
// console.log(price, brand); //return price --> 800

// const [first,second,third,fourth] = [10,20,50,12,20]
// console.log(first,second,third,fourth); 

// const numbers = [62,60,45];
// const [height,weight] = numbers;
// console.log(height,weight);

// const user = {
//     username: 'Faraz',
//     Age: 70,
//     Profession: "Ghumano",
//     city: "Joypurhat",
// } 

// const {username, Age, city, Profession} = user;
// console.log(username, Age, city, Profession);

// const myObject = {
//     student : 'Mike',
//     teacher : 'Susan'
// };
// const {student: pupil, teacher: prof} = myObject;
// console.log(pupil,prof);

const employee = {
    id: 607,
    UserNAme: 'John',
    dept: 'Spy',
};
const age = employee.age ? employee.age : 25; //age set on the employee list
console.log(age);

const {UserNAme, Age = 30} = employee; //age set on the employee list
console.log(Age);

