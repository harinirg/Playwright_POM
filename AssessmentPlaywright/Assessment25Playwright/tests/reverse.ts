import promptSync from "prompt-sync";
const prompt = promptSync();
let num = Number(prompt("Enter a five-digit number: "));
function reverseNumber(num: number): void {
    if (num >= 10000 && num <= 99999) {
        let rev = 0;
        while (num > 0) {
            let digit = num % 10;
            rev = rev * 10 + digit;
            num = Math.floor(num / 10);
        }
        console.log("Reversed Number:", rev);
    } else {
        console.log("Enter a valid five-digit number");
    }
}
reverseNumber(num);