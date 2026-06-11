/* Operator
   1.Operator is a symbol is used to perform operations between two operands
     Example:- a+b
              (a,b) --> operands
              ( + )--> operator
*/

let a:number = 2;
let b:number = 5;

// 1.Arthimetic Operator --> These operators perform basic mathematical operations
console.log("------Arthimatic Operators------")
console.log("Addition:-",a+b);
console.log("Subtraction:-",a-b);
console.log("Multiplicatiion:-",a*b);
console.log("Division:-",a/b);
console.log("Modulo Division:-",a%b);
console.log("Expotential:-",a**b);

// 2.Assignment Operators --> Used to assign values to variables.
a = 20;
b = 30;
console.log("------Assignment Operators------")
console.log("a=a+b:-",a+=b) // a=a+b
console.log("a=a-b:-",a-=b) // a=a-b
console.log("a=a*b",a*=b) // a=a*b
console.log("a=a/b",a/=b) // a=a/b
console.log("a=a%b",a%=b) // a=a%b
console.log("a=a**b:-",a**=b) // a=a**b


// 3.Realtional/comparsion Operators --> Used to compare values and return true or false
a = 2
b = 5
console.log("------Realtional Operators------")
console.log("a>b:-",a>b)
console.log("a<b:-",a<b)
console.log("a>=b:-",a>=b)
console.log("a<=b:-",a<=b)
console.log("a==b:-",a==b) 
console.log("a!=b:-",a!=b)

// difference between == and ===
let nu1:any = 10;
let nu2:string = "10";
console.log("Difference between == & ===")
console.log("num1==num2:-",nu1==nu2); // compare only values
console.log("num1==num2:-",nu1===nu2); // compare values and types
  

// 4.Logical Operators --> used between boolean vairables
/*
        b1   |   b1    |  AND   |    OR    |  NOT(b1)
      ------------------------------------------------
      true   | true   |  true   |   false  |   false
      true   | false  |  false  |   false  |
      false  | true   |  false  |   false  |   true
      false  | false  |  false  |   true   |
    - we can also use mix of logical and realtional operators
*/

let b12:boolean = true
let b21:boolean = false
console.log("------Logical Operators------")
console.log("b1 && b2:-",b12&&b21);
console.log("b1 || b2:-",b12||b21);
console.log("!b2:-",!b21);
console.log(20>30 && 10>5) //true
console.log(10<20 || 5>10) //true


/* 5.Increment and Decrement Operators
        Increment - (++)
        Decrement - (--)
    pre --> assignment next operation
    post --> operation next assignment
*/
let num:number = 30
console.log("------increment and Decrement Operators------")
console.log("post Increment:-",num++) // post Increment
console.log("post Decrement:-",num--); // post Decrement
console.log("pre Increment:-",++num) // pre Increment
console.log("pre Decrement:-",--num); // pre Decrement

/* 6.Ternary/conditional Operator
     syntax:-exp?:res1:res2;
*/

let a14:number = 100;
let a21:number = 200;
let res:boolean = (a14>a21)?true:false;
console.log("------Ternary Operator------")
console.log(res);

// Example - 2
let personAge:number = 30;
let res1:string = (personAge>18)?"ADULT":"MINOR";
console.log(res1);