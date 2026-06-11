/* Reduce
   - Applies a function on every element of an array and returns a single value
   - Syntax:-
        array.reduce(function(accumulator,currentValue,index,array)
        {
            // code
        })


*/

// Example - Get total of all elements in an array.

let values1:number[] = [1,2,3,4,5]
let total = 0
for(let i=0;i<values1.length;i++)
{
    total = total+values1[i];
    
}
console.log("Sum of all numbers:-",total)

// using reduce method
let Total = values1.reduce((total,element)=>{
     return total+element
})
console.log("Sum of elements in array:-",Total)