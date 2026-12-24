const numbers=[1,2,3,4,5];
const steps=2;

const rotation =steps % numbers.length;

const rotated = [
    ...numbers.slice(numbers.length - rotation),
    ...numbers.slice(0,numbers.length - rotation) 
] ;

console.log("Rotated array:",rotated)