const numbers= [10,20,10,30,20,40,50,30];

const uniqueNumbers = [...new Set(numbers)];

console.log("Original array:", numbers);
console.log("Unique values:", uniqueNumbers)