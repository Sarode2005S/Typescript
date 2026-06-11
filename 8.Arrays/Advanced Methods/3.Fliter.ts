/* Filter()
   - Creates a new array with all the elements that pass/staisfy the fucntion
   - It takes function as a parameter
   - It Returns eith same or fewer number of elements compared to original array.
   - Syntax
        array.filter(function(currentValue,index,array)
        {
            // code
        })
                
*/

// Example 1 - Get the only even number form an array
let values:number[] = [1,2,3,4,5]
let EvenNumbers = values.filter((num)=>{
    return num%2 == 0;
})
console.log("Even Numbers:-",EvenNumbers)

// Example 2 - Get the only even number form an array
let GreaterNumbers = values.filter((num)=>{
    return (num > 3);
})
console.log("Numbers>3:-",GreaterNumbers)