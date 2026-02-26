const king = {name: 'Musa', age: 25, kingdom: 'Pride Lands'};
const keys = Object.keys(king);
const values = Object.values(king);
console.log(values);
console.log(keys);


const myComputer = {
    Name: 'Asus',
    Ram: '32GB',
    Price: '20,0000',
    CPU: 'Ryzen',
};
const item = Object.keys(myComputer);
const item_values = Object.values(myComputer);
const item_entires = Object.entries(myComputer);
console.log(item); //return [ 'Name', 'Ram', 'Price', 'CPU' ]
console.log(item_values); //return [ 'Asus', '32GB', '20,0000', 'Ryzen' ]
console.log(item_entires); //return [[ 'Name', 'Asus' ],[ 'Ram', '32GB' ],[ 'Price', '20,0000' ],[ 'CPU', 'Ryzen' ]]