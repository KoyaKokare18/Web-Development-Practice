function calculator(a, b, operator) {
    if (operator === "+") {
        return a + b;
    } else if (operator === "-") {
        return a - b;
    } else if (operator === "*") {
        return a * b;
    } else if(operator === "%") {
        return a%b;
    } else if (operator === "/") {
        if (b === 0) {
            return "Cannot divide by zero";
        }
        return a / b;
    } else {
        return "Invalid operator";
    }

}

console.log("Addition:", calculator(10, 5, "+"));
console.log("Subtraction:", calculator(10, 5, "-"));
console.log("Multiplicatioin:", calculator(10, 5, "*"));
console.log("Remainder:",calculator(10,5,"%"));
console.log("Division:", calculator(10, 0, "/"));