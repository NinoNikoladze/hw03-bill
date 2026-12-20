// bill.js - split the bill between friends


const billText = "87";
const friends = 4;
const bill = Number(billText)
const leftover = bill % friends;
const resultForEach = ((bill-leftover)/friends);
const wallet = 22

if(friends % 2 === 0) {
    console.log('Even')
}
else  {
console.log('Odd')
}

if(wallet > 21 && bill > 0) {
    console.log('we are able to pay')
}

else {
console.log('we need help')
}

console.log(Number('ten'))  // Result is Nan (Not a number) as we put string and tried to transform it into number