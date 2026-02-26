const employee = {
    name: 'John Doe',
    position: "Software Engineer",
    1:'Desk One',
    'home-address': 'Dhaka',
    salary: 25000,
}
for(const keyItem in employee){
    // console.log(keyItem);
    const value = employee[keyItem];
    console.log(keyItem,value);
}