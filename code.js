<<<<<<< HEAD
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
=======
let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
let string = "";
let arr = Array.from(buttons);
arr.forEach (button => {
    button.addEventListener('click',(e) =>{
        if (e.target.innerHTML  ==  ' = ' ) {
                string = eval(string);
                input.value = string;

            }

        else if( e.target.innerHTML ==  'AC' )
              {
                string = "";
                input.value = string;
            }
         else if( e.target.innerHTML == 'Del' )
           {
                string = string.substring(0,string.length-1);
                input.value = string;
            
            }
            else{

                    string += e.target.innerHTML;
                    input.value = string;
            }
        })
    })
>>>>>>> f8816eab9e18d2db524f661f45ba29793a876327
