function calculateTotal(...prices) {
    let total = 0;

    for (const price of prices) {
        total += price;
    }

    return total;
}

console.log(calculateTotal(100, 250, 50));
console.log(calculateTotal(10, 20, 30, 40, 50));