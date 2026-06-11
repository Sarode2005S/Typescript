/* Function 
   - It is a block code executed to perform a task
   - Types of Functions
     1.Named FUnction
     2.Ananomyous Function
     3.Arrow Function
*/

/* 1.Named Function
     - It has a specific name and can be reused multiple times in the code
     - Syntax
        function functionName(parameters): returnType 
        {
            // function body
        }

*/

// Example 1 - without parameter and return type
function display():void{
    console.log("Welcome to funtion concept");
}
display();

// Example 2 - parameter and return type
function sum(a:number,b:number):number{
    return a+b;
}
let result:number = sum(10,20)
console.log("The sum of a and b :-",result);

// Example 3 - With rest Parameters
// Rest parameters does restrict the number of values that you can pass a function

function addNumbers(...num:number[]):void{
      let i;
      let sum:number = 0;
      for(i=0;i<num.length;i++){
        sum=sum+num[i];
      }
      console.log(sum)
}
addNumbers(2,3,4)

// Example - 4
function greeting(greet:string,...name:string[]):string{
    return greet+' '+name;
}
console.log(greeting("Raghu","Kiran","Good Morning"));

// Example - 5
function findElemenets(...elements:(number|string)[]):number
{
    return elements.length;
}
console.log(findElemenets("john",1,"Maruthi",2));
console.log(findElemenets(1,2));
console.log(findElemenets("A","B","C","D"))

// Example - 6 - Optional Parameter
function displayDeatils(id:number,name:string,email?:string){
    console.log("ID:-",id);
    console.log("NAME:-",name);
    if(email !== undefined){
      console.log("EMAIL;-",email)
    }      
}
displayDeatils(1,"Maruthi","abc@gmail.com")
displayDeatils(1,"Maruthi")

// Default parameters
function calcualteDiscount(price:number,rate:number=0.30):void{
     let discount:number = price*rate;
     console.log("Discount Amount:-",discount)
}
calcualteDiscount(100);


