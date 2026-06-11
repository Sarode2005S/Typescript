/* Some()
   - Checks if any element satisifies a condition
   - Returns true of at least one element passes the condition ,else false.
   - Syntax:-
      array.some(function(currentValue,index,array)
      {
           // code
      })

*/

// Example 1 :- check array contains negative values

let nu:number[] = [1,2,3,4]
let hasNegative:boolean = nu.some((element)=>{
    return element<0
});
console.log("Does array contians Negatives:-",hasNegative)

