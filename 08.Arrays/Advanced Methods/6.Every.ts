/* Every()
   - checks if all elements satisfy a condition
   - Returns true if all elements pass the condition
   - Syntax
     array.every(function(currentValue,index,array)
     {
         // code
     })


*/

let numbers3:number[] = [2,4,6,8,10];
let allEvenNumbers = numbers3.every((element)=>{
    return element %2 == 0
})
console.log("All even numbers:-",allEvenNumbers)