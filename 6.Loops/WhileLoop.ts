/* Loops
   - This are block of statements executed repeatly untill condition fails 

 */

/* 1.While Loop
     - The while loop executes a block of code as long as the condition is true.
    - Syntax:
        while (condition) 
        {
             // Code to execute
        }

*/

// Example - 1
let i:number = 1; // starting point
while(i<=5){       // where to stop
    console.log(i)
    i=i+1          // value to increment
}

// Example - 2
let num9:number = 1;
while(num9<=10){  
    if(num9%2 == 0){
     console.log(num9); 
    }
    num9++

}

// example - 3
let odd:number = 1;
while(odd<=10){
    if(odd!==0){
    console.log(odd);
   }
    odd = odd+2;
}

// Example - 4 --> 1 - 10 descending order
let k:number = 10;
while(k>=1){
    console.log(k)
    k--;
}

// Infinite loop -- when conditioin never become false it will go to infinite loop
while(true){
    console.log(1);
}