const king = {name: 'Musa', age: 25, kingdom: 'Pride Lands'};
Object.freeze(king); //freeze use করার জন্য object কে আর কোনভাবে নতুন মান দেয়া যাবেনা আর ডিলিট করাও যাবেনা।
delete king.kingdom;
king.queen = 'sahiba'
console.log(king);

// seal method
const queen = {Name: 'Maliha', Age:23, pride: 'USA'};
Object.seal(queen);
delete queen.Name;
queen.king = 'Masud'
queen.Age = 24;
console.log(queen);