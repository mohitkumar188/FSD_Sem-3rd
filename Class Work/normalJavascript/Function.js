function calculator(a, b) {
    function add() {
        return a + b;
    }

    function subtract() {
        return a - b;
    }

    function multiply() {
        return a * b;
    }

    function divide() {
        return b === 0 ? "Error: Division by zero" : a / b;
    }

    // Saare operations execute karke ek clean summary return karega
    return {
        sum: add(),
        difference: subtract(),
        product: multiply(),
        quotient: divide()
    };
}

const result = calculator(12, 4);
console.log(result);
// Output: { sum: 16, difference: 8, product: 48, quotient: 3 }
