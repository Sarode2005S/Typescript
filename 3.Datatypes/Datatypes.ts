// Typescript is Statically typed Language

let data:number = 10; // number
// data = "Thirty"; - Compile time error
console.log(data);

/* Datatype
   1.It specify types of data store by vairable.
     Example:- let age:number = 10;
           number --> Datatype
           Annotation(:number) --> Applying the datatype using (:) 
             let name = "number";
           Type inference --> if we not explictly specify type autoamtically assigned to vairable
                              based on value                
*/

/* 1)Primitive Datatypes(Bulit-in)
      Number
      String
      Boolean
      Null
      Undefined
      Any
      Union type
      void
*/

// 1.Number --> it is used to represents both integer,floating
let age1:number = 30;
let price = 25.5
let big = 2345356;

console.log("Age of person:-",age1)
console.log("The price of item:-",price)
console.log("Big number:-",big)

// 2.String --> collection of characters enclosed with quotations.
let firstname:string = 'Sarode';
let middlename:string = "Maruthi";
let lastname:string = `Rao`

console.log(`Hello,${middlename} ${lastname}`);


// 3.Boolean --> Represent true/false values
let isStudent:boolean = true;
let hasJob:Boolean = false;

console.log("Is Student:-",isStudent);
console.log("Has Job:-",hasJob);


// 4.Null --> initially we dont have any value
let AssignedDate = null;
AssignedDate = 10;

console.log(AssignedDate)


// 5.Undefined --> Exactly dont know the value
let car1;
console.log(car1);   //undefined


// 6.Any --> It can hold any type of value irrespective of the type of data.
let value1:any = "Hello Ramu";
console.log(typeof value1)
value1 = 10;
console.log(typeof value1)
value1 = true;
console.log(typeof value1)


// 7.Union --> used to combine multiple types
let id:number|string|boolean;
id = "ABC123"
console.log(id)
id = 345
console.log(id)
id = true;
console.log(typeof id)


// 8.void --> function not returning anything
function Show():void
{
     console.log("Welcome to my world")
}
Show();

function Sum2(a:number,b:number):number
{
    return a+b;
}
let result1 = Sum2(10,20);
console.log("Sum of two numbers:-",result1);

 
