function fibonacci(number) {
    if (number <= 1) {
        return number;
    }

    return fibonacci(number - 1) + fibonacci(number - 2);
}

const terms = 8;
const sequence = [];

for (let i = 0; i < terms; i++) {
    sequence.push(fibonacci(i));
}

console.log(sequence);