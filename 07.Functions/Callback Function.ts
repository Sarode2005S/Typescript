/* 1.Callback Function
   - It is a function that is passed as a argument to the another function
     that can be executed later
    
  2.Why Use Callback Functions?
     - it useful when you want to execute only after another function.
     - common in asynchronous operations like Api calls,File or event handling.

*/

// Example - 1

// It takes callback function as a paramenter
function wish(name:string,smg:(message:string)=>void){
    console.log(name);
    smg("Welcome")
}

// callback function
function showMessage(message:string)
{
    console.log(message)
}
// Calling the function by passing the callback function
wish("John",showMessage);


// Example - 2
function Sum(a:number,b:number,callback:(result:number)=>void){
    let result = a+b;
    callback(result)
}
function DisplayResult(result:number):void{
    console.log(result);
}
Sum(10,20,DisplayResult)