/* 1.Function Overloading
     - Creating a function with same name but different parameter lists.

   2.Why Use Function Overloading?
     • Helps create functions that work differently based on input types.
     • Improves code readability and reusability.
   
    3.Implementation steps:-
      - Write a signatures of functions
      - Implement a function
      - calling function

*/

// Example - 1 --> Overloading with Different Parameter Types
/* function getInfo(id:number):string;
function getInfo(name:string):string;

function getInfo(param:number|string):string
{
    if(typeof param == "number")
        return (`User id ${param}`);
    else
       return (`User Name is ${param}`);
}
console.log(getInfo(101));
console.log(getInfo("John")) */

// Example - 2 --> Different number of Parameters
/* function addition(a:number,b:number):number;
function addition(a:number,b:number,c:number):number;

function addition(a:number,b:number,c?:number):number
{
    if(c !== undefined){
        return a+b+c;
    }
    
     return a+b;
    
}
console.log(addition(20,30)) // a+b
console.log(addition(29,40,30)) // a+b+c
 */

// Example - 3 --> Different number of return types
/* function processInput(input:string):string;
function processInput(input:number):number;

function processInput(input:string|number):string|number
{
        if (typeof input == "string")
            return input.toUpperCase();
        else
            return input*input
}
console.log(processInput("maruthi"));
console.log(processInput(5)) */


// Example - 4
function Greet(name:string):string;
function Greet(age:number):string;
function Greet(isMarried:boolean):string;

function Greet(value:string|number|boolean):string|number|boolean
{
        if(typeof value == "string")
            return `Hello ${value}`
        else if(typeof value == "number")
            return `You are ${value} years old`
        else
            var res:string = value?"isMarried":"NotMarried";
            return res;
}
console.log(Greet("Maruthi"))
console.log(Greet(20))
console.log(Greet(true));