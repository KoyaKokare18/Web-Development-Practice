const first = [10, 20, 30, 40, 50];
const second = [30, 40, 60, 70];

const secondSet = new Set(second);

const common = first.filter((value) => {
    return secondSet.has(value);
});

console.log("Common values:", common);