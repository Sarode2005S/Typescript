/* If condition
  1. Check if a character is uppercase.
  2. Check if a number is a multiple of 10.
*/

// Example - 1
let character:string = "D"
if (character >= "A" && character<="Z"){
    console.log(`${character} is upper case `);
}

// Example - 2
let val:number = 30;
if (val%10 == 0){
    console.log("Multiple of 10")
}

/* If else Condition
    3. Check if a person is a teenager (age between 13 and 19).
    4. Compare two numbers and print the larger one.
    5. Check if a number is positive, negative, or zero.
    6. Check if a person is eligible for a senior citizen discount (age >= 60).

*/

// Example - 3
let age11:number = 16;
if (age11>=13 && age11<=19){
    console.log("Person is a teenager");
}
else{
    console.log("Person is not a teenager")
}

// Example - 4
let v1:number = 100;
let v2:number = 20;
if(v1>v2){
    console.log(`${v1} is largest number`)
}
else{
    console.log(`${v2} is largest number`)
}

// Example - 5
let n:number = -7
if (n>=0 ){
   console.log(`${n} is a positive number`)
}
else if (n<=0){
    console.log(`${n} is negative number`)
}
else{
    console.log("Number is Zero")
}

// Example - 6
let personage:number = 59;
if (personage >= 60){
    console.log("person is eligible for a senior citizen discount")
}
else{
     console.log("person is not eligible for a senior citizen discount")
}


/* Nested if else statment
    7. Check if a number is positive and even.
    8. Check if a character is an uppercase vowel.
    9. Find the largest of three numbers.
    10. Check if a number is a multiple of both 5 and 10.
    11. Check if a character is a vowel or consonant.
    12. Check if a number is divisible by both 2 and 3
*/

// Example - 7
let n1:number = 15;
if (n1 > 0)
{
    if (n1%2 === 0)
    {
        console.log(`${n1} is positive and even.`)
    }
}

// Example - 8
let char:string = "E";
if(char>='A' && char<='Z'){
    if(char==='A' || char==='E' || char==='I' || char==='O' || char==='U' ){
           console.log(`${char} is a vowel uppercase letter`)
    }
}

// Example - 9
let d1:number = 100;
let d2:number = 300;
let d3:number = 90;
if (d1>=d2 && d2>=d3){
    console.log(`${d1} is largest number`)
}
else if (d2>=d3 ){
    console.log(`${d2} is largest number`)
}
else{
    console.log(`${d3} is largest number`)
}

// Program 10: Check if a number is a multiple of both 5 and 10
let num40: number = 50;
if (num40 % 5 === 0) {
    if (num40 % 10 === 0) {
        console.log(`${num40} is a multiple of both 5 and 10.`);
    }
}

// Program 11: Check if a character is a vowel or consonant
let ch3: string = 'E';
if (ch3 === 'a' || ch3 === 'e' || ch3 === 'i' || ch3 === 'o' || ch3 === 'u') {
    console.log(`${ch3} is a vowel.`);
} else {
    if (ch3 === 'A' || ch3 === 'E' || ch3 === 'I' || ch3 === 'O' || ch3 === 'U') {
        console.log(`${ch3} is a vowel.`);
    } else {
        console.log(`${ch3} is a consonant.`);
    }
}

// Program 12: Check if a number is divisible by both 2 and 3
let num5: number = 12;
if (num5 % 2 === 0) {
    if (num5 % 3 === 0) {
        console.log(`${num5} is divisible by both 2 and 3.`);
    } else {
        console.log(`${num5} is divisible by 2 but not by 3.`);
    }
} else {
    if (num5 % 3 === 0) {
        console.log(`${num5} is divisible by 3 but not by 2.`);
    } else {
        console.log(`${num5} is not divisible by either 2 or 3.`);
    }
}

/* Switch case Statements
    13. Print the corresponding month name for a given month number.
    14. Perform basic arithmetic operations based on user input.
    15. Print the season based on the month number.
*/

// Program 13: Print the corresponding month name for a given month number
let month1: number = 5;
switch (month1) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Invalid month");
}

// Program 14: Perform basic arithmetic operations based on user input
let operator: string = '+';
let a3: number = 10, b3: number = 5;
switch (operator) {
    case '+':
        console.log(`Result: ${a3 + b3}`);
        break;
    case '-':
        console.log(`Result: ${a3 - b3}`);
        break;
    case '*':
        console.log(`Result: ${a3 * b3}`);
        break;
    case '/':
        console.log(`Result: ${a3 / b3}`);
        break;
    default:
        console.log("Invalid operator");
}

// Program 15: Print the season based on the month number
let month2: number = 4;
switch (month2) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;
    default:
        console.log("Invalid month");
}
