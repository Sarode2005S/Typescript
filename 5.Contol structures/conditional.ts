/* Conditional Statements
   1.It is also called decisionmaking statements
   2.This sequence of statments execute based on conditions
   3.Types of conditional statements
     - If statement
     - If-else statement
     - Nested If-else statement
     - Switch case statment

*/

/* 1.if Statement
     - If statement execute block of code when condition is true.
     - If condition evalute false,the code inside if block skipped
     -Syntax:-
       if (condition) {
           // Code to execute if condition is true
       }
*/

let age0:number = 30;
if(age0>=18)
{
    console.log("You are elligible to vote");
}

/* 2.If-else Statement
     - In this statement if condition is true block of statement executed.
     - If the condition is false the else block will be executed.
     - Syntax:-
         if (condition) 
        {
            // Code to execute if condition is true
        } 
        else 
        {
           // Code to execute if condition is false
        }

*/

let value:number = 10
if (value%2 == 0){
    console.log(`${value} is a Even Number`)
}
else{
     console.log(`${value} is a Odd Number`)
}

/* 3.Nested if-else Statement
    - This is used when multiple conditions need to be checked sequentially.
    - The first true condition is executed, and the rest are skipped.
    - Syntax:
        if (condition1) 
        {
             // Code for condition1
        } 
        else if (condition2) 
        {
             // Code for condition2
        } 
        else if (condition3) 
        {
             // Code for condition3
        } 
        else 
        {
              // Code to execute if none of the conditions are true
        }
    -Example:-
       marks >=90  A
       marks >=75  B
       marks >=60  C
*/

let marks:number = 10
if (marks>=90 && marks<=100){
    console.log("Grade A");
}
else if(marks>=75 && marks<=90){
    console.log("Grade B");
}
else if (marks>=60 && marks<=75){
    console.log("Grade C");
}
else{
    console.log("Grade D");
}

// Example - 2

let browser:string = 'Edge';
if (browser === "Chrome"){
   console.log("Browser is chrome")
}
else if(browser === "Firefox"){
    console.log("Browser is Firefox");
}
else if(browser === "Edge"){
    console.log("Browser is Edge")
}
else {
    console.log("Other Browsers")
}

/* Switch case Statement
   - The switch statement allows testing a variable against multiple values (case).
   - If a match is found, that case block executes. The break statement stops execution after a match.
   - The default case runs if no match is found
   - Syntax:
        switch (expression) 
        {
            case value1:
                // Code for case value1
                break;
            case value2:
                // Code for case value2
                break;
            case value3:
                // Code for case value3
                break;
            default:
                // Code to execute if no case matches
        }
    - if we not use break statement it will continue and print next statement
      untill it find break statment


*/

let day:number = 1;
switch(day){
    case 1:
        console.log("Day is Monday");
        // break;
    case 2:
        console.log("Day is Tuesday");
        break;
    case 3:
        console.log("Day is Wednesday");
        break;
    case 4:
        console.log("Day is Thursday");
        break;
    case 5:
        console.log("Day is Friday");
        break;
    case 6:
        console.log("Day is Saturday");
        break;
    case 7:
        console.log("Day is sunday");
        break;
    default:
        console.log("Invalid day")

}

// Example - 2
let x9:number = 10;
let y:number = 5;
switch(x9-y)
{
    case 0:
        console.log("Result is Zero")
        break;
     case 1:
        console.log("Result is 1")
        break;
     case 3:
        console.log("Result is 3")
        break;
    case 5:
        console.log("Result is 5")
        break;
    default:
        console.log("Result something else")
}

