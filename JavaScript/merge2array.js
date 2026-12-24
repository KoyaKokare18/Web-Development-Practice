const first=[1,4,7,10];
const second = [2,3,8,11];

let i =0;
let j = 0;
const merged = [];

while (i < first.length && j < second.length) {
    if (first[i] <= second[j]) {
        merged.push(first[i]);
        i++;
    } else {
        merged.push(second[j]);
        j++;
    }
}

while (i < first.length) {
    merged.push(first[i]);
    i++;
}

while (j < second.length) {
    merged.push(second[j]);
    j++;
}

console.log("Merged array:", merged);