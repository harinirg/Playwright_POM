import promptSync from "prompt-sync";
const prompt = promptSync();
let num1 = Number(prompt("Enter first Number: "));
let num2 = Number(prompt("Enter second Number: "));
if (Number.isInteger(num1) && Number.isInteger(num2)) {
    console.log("Add:", num1 + num2);
    console.log("Sub:", num1 - num2);
    console.log("Mul:", num1 * num2);
    if (num2 != 0) {
        console.log("Div:", num1 / num2);
    } else {
        console.log("Division by zero is not allowed.");
    }
} else {
    console.log("Invalid input!");
}