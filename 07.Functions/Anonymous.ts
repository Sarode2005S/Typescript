/* 2.Anonymous Function
     - It also called as unamed/nameless function
     - It doesnt have a function name.
     - FUnction name is assiigned in vairable
     - Syntax:- 
     let variableName = function(parameters): returnType 
     {
        // function body
     };
     vairbleName();

*/

// Example - 1 - simple function
let msg = function():string
{
   return "Hello Typescript";
}
console.log( msg() );

// Example - 2 --> With Parameters
let multiply = function (a:number,b:number):number{
    return a * b;
}
console.log(multiply(15,7));
