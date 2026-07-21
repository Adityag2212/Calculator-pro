const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.getAttribute("data-value");

        // AC
        if (value === "AC") {
            expression = "";
            inputBox.value = "";
            return;
        }

        // Delete
        if (value === "Del") {
            expression = expression.slice(0, -1);
            inputBox.value = expression;
            return;
        }

        // Equal
        if (value === "=") {

            if (expression === "") {
                return;
            }

            try {
                expression = String(eval(expression));
                inputBox.value = expression;
            }

            catch (error) {
                inputBox.value = "Error";
                expression = "";
            }

            return;
        }

        // Percentage
        if (value === "%") {

            if (expression === "") {
                return;
            }

            try {
                expression = String(eval(expression) / 100);
                inputBox.value = expression;
            }

            catch (error) {
                inputBox.value = "Error";
                expression = "";
            }

            return;
        }

        // Prevent two operators together
        const operators = ["+", "-", "*", "/"];
        const lastCharacter = expression.slice(-1);

        if (
            operators.includes(value) &&
            operators.includes(lastCharacter)
        ) {
            expression = expression.slice(0, -1);
        }

        // Prevent multiple decimal points
        if (value === ".") {

            const currentNumber = expression.split(/[+\-*/]/).pop();

            if (currentNumber.includes(".")) {
                return;
            }
        }

        // Add value
        expression += value;
        inputBox.value = expression;

    });

});