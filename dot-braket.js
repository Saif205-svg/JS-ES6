const employee = {
    name: 'John Doe',
    position: "Software Engineer",
    1:'Desk One',
    'home-address': 'Dhaka',
    salary: 25000
}
console.log(employee.position);
console.log(employee['name']);
console.log(employee['1']);
console.log(employee['home-address']);
const salary = employee.salary;
const key = 'salary';
console.log(employee[key]);