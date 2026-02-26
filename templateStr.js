const giveMoney = `Give Me Some Money ${(10+50)*10+30}`;
console.log(giveMoney);

function getCardHTML(name, price, description){
    const div = `
    <div class="card">
         <h2>${name}</h2>
         <p> $ ${price}</p>
         <p> ${description}</p>
    </div> 
    `
    console.log(div);
} getCardHTML('Xiaomi','25000','This is Brand New Xiaomi Phone I love Xiaomi 15 Ultra series');