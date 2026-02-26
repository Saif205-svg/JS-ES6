const employee = {
    name: 'John Doe',
    position: "Software Engineer",
    1:'Desk One',
    'home-address': 'Dhaka',
    salary: 25000,
    family:{
        father:'Richard Doe',
        // mother:{
        //     name:'Jane Doe',
        //     Age: 50,
        // }
    }
};
console.log(employee.family.mother?.Age); // (?) দেয়ার কারন যদি mother এর মান থাকে তাহলে খুজ আর নাহলে undefined return কর।

const user = {userName: 'John'}
const zip = user.address?.zip;
console.log(zip); //return undefined