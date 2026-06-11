/* Map()
   - creates an new array with the result of calling the fucntion on every element of an array
   - It takes function as a parameter
   - Returns the same number of elements that we have orginal array
   - Syntax:-
     array.map(function(currentValue,index,array)
     {
         // code
     })

*/

// Example - 1 :- Get square of all numbers in an array
let nums:number[] = [1,2,3,4,5];
let squareNumbers = nums.map(function(element)
{
    return (element*element);

})
console.log("Orginal Array:-",nums)          // [1,2,3,4,5]
console.log("Squared Numbers",squareNumbers) // [1,4,9,16,25]

// Example - 2 :- Double each number
let Double = nums.map((element)=>{

    return (element+element)
})
console.log("Orginal Array:-",nums)  // [1,2,3,4,5]
console.log("Doubled Numbers",Double) // [2,4,6,8,10]