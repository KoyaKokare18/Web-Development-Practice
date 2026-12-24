const numbers= [12,45,7,89,23,89,60];

const uniqueNumbers = [...new Set(numbers)];
uniqueNumbers.sort((a,b) => b - a);

if (uniqueNumbers.length < 2) {
    console.log("A Second-largest distinct value does not exist. ");

} else {
    console.log("Second-largest number:", uniqueNumbers[1]);
}