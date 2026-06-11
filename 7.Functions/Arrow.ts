/* 3.Arrow Functions
     - it is also called as Lamda Functions
     - It is also a type Anonymous Function
     - Arrow functions provide a shorter syntax for writing functions.
     - Syntax:-
        let functionName = (parameters): returnType => expression;

*/

// Example - 1: with no parameter and no return type
let greet = ():void => {
    console.log("Welcome typescript")
}
greet()

// Example - 2: with parameter and return type
let add = (x:number,y:number):number =>{
    return x+y;
}
console.log(add(1,2));

// example - 3
let multi = (a:number,b:number):number => a*b;
console.log(multi(1,3))

// Example - 4 --> Optional Parameter
let details = (id:number,name:string,email?:string):void => {
    console.log("ID:-",id);
    console.log("NAME:-",name);
    if(email !== undefined){
      console.log("EMAIL;-",email)
    }      
}
console.log(details(1,"maruthi","abc@gmail.com"))

// Example - 5 --> Default Parameters
let Discount = (price:number,rate:number=0.30):void=>{
     let discount:number = price*rate;
     console.log("Discount Amount:-",discount)
}
console.log(Discount(100,0.5));
console.log(Discount(100));

// Example - 6 --> Rest Parameters
let greting =(greet:string,...name:string[]):string=>{
    return greet+' '+name;
}
console.log(greting("Raghu","Kiran","Good Morning"));