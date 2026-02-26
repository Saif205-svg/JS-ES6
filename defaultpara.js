function  multiply(num1,num2 = 10){ //default parameter হিসেবে ১০ সেট করা হয়েছে 
    const result = num1*num2;
    console.log(result);
} multiply(10);

function Name(firstName,lastName = 'Islam'){
    const fullName = firstName + ' ' + lastName;
    console.log(fullName);
} Name('Kamal');