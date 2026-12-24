let numbers=[12,45,18,89,17];
let largest=numbers[0];

for(let i=1;i< numbers.length;i++)  {
    if(numbers[i]>largest) {
        largest=numbers[i];
    }
}
console.log("Largest Number:",largest)