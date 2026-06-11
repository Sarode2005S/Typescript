/* Vairable
   1.It is container used to store the value.
     Example:-
       x = 10; 
       studentName = "John";
    2.Ways of creating vairables[var,let,const].
      Syntax:- keyword variablename:datatype = value;
      Example:- var age:number = 20;
    3.Var
      We dont use this modern JS/Ts
      Avoid var because it has function scope and lead to unexpected
    4.let
      use let when you need a vairable that can change
    5.Const
      use const when the vairable value should not change

                                  |     Var        |   let          |    const       |
     Scope                        |  Functional    |  Block         |     Block      |
     Declaration/value Assignment |  Not mandatory |  Not mandatory |    Mandatory   |            
     Re-declaration               |     yes        |   No           |     No         |
     Re-initilisation/Assignment  |     yes        |   yes          |     No         |
     Hoisting                     |   undefined    | Not initilised | Not initilised |
*/


// 1)Scope -- Functional , Block 
/* var
  1.it is a function scope vairable.
  2.It can be acessed within block and outside of the block

 */

console.log("-----Var keyword scope-----")
function Functionscope(){
    if(true)
    {
        var msg = "Hello world"
        console.log("Inside Block:-",msg)
    }
    console.log("Outside Block:-",msg)
}
Functionscope();

/* let,const 
    1.Both are block scope vairables.
    2.Can be acessed with in the block not outside of the block  
*/

console.log("-----let,const keyword scope-----")
function Blockscope(){
    if(true)
    {
        let msg = "Hello world"
        const greet = "Welcome"
        console.log("Inside Block:-",msg)
        console.log("Inside Block:-",greet)
    }
    //  console.log("Outside Block:-",msg)
    // console.log("Inside Block:-",greet)
}
Blockscope();

// 2)Declaration / value assignment

/* var
   1. It can be declared without intilisation
*/

var x; // declaration
console.log(x) 
x = 10; // inilisation
console.log(x) 

/* let
    1. let can be declared without intilisation
*/
let age;
console.log(age)
age = 20;
console.log(age)

/* const 
   1. const must be initliised at the time declaration
*/
const pi = 1.357;
console.log(pi)


// 3)Re-Declaration

// var --> It allows Re-declaration 
var city = "Adoni";
var city = "Los angles"
console.log(city);

// let,const = It cant be re-Declaration

let country = "india"
// let country = "USA" -- Cannot redeclare block-scoped variable

const planent = "Earth";
// const planent = "Mars" --Cannot redeclare block-scoped variable


/* 4)Re-initilisation/Re-Assignment
    var,let --> Re-assigned Allowed
    const --> Re-assignment is not allowed
*/

// Example 1: Var allows re-assignment

var integer = 0;
integer = -9;
console.log(integer)

// Example 2: let allows re-assignment

let work = "done";
 work = "not done";
 console.log(work)

// Example 3:const not allows re-assignment
const p = 2;
// p = 4 --> Not allowed


/* 5)Hoisting 
     var --> Hoisted with undefined
     let --> not initialsed
     const --> not initialsed
*/

// console.log(h); -- variable 'h' is used before being assigned.
var h  = 9;
console.log(h)

//console.log(u); -- not intilitsed
let u = 0;
console.log(u)
