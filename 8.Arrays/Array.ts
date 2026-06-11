// /*
//     Arrays in Typescript
//    -----------------------------------
//    - It is a special type used to store multiple values
//    - The value may be of same or different datatype.
//    - It can be declared using [] or generic Array<T> type.
//    - Indexing starts from 0.
//    - It is an ordered collection of elements

//    Declaring an Array
//    ----------------------------
//    - Using square brackets ([]) (array literal syntax).
//    - Using Array<Type> (generic array syntax)

//    Accessing Array Elements
//    ------------------------------------
//     • Access by index (indexing starts from 0).
//     • Printing arrays using console.log().

//     Iterating Over an Array
//     ----------------------------------
//      - Using Simple loop
//      - Using for-in loop (index) indexing used
//      - Using for-of loop (Values) directly capture data

// */

// // Approach 1 :- Using square brackets ([]) (array literal syntax).
// let names:string[] = ["Maruthi","Raghu","Rakesh"]

// // Approach 2 :- Using Array<Type> (generic array syntax)
// let EmpName:Array<string> = ["Raghu","Ashwini","Pavan"];
// let data: Array<any> = [1, "john", true, null];

// // Example 1:-Iterting over an array using simple for loop
// console.log("----Itering Array simple for loop----")
// for(let i=0; i<names.length; i++)
// {
//      console.log(names[i]) // i is index
// }

// // Example 2:-Iterting over an array using for-in loop
// console.log("----Using For-in Loop----")
// for(let i in EmpName){
//     console.log(EmpName[i])
// }

// // Example 3 :- Itering over an array using for-of loop
// console.log("----Using For-of Loop----")
// for(let value of data){
//     console.log(value);
// }

// // Example 4 :- Passing an array to the function
// function search(ele: number, arr: number[]): boolean
// {
//       for (let i = 0; i < arr.length; i++) 
//         {
//            if (arr[i] === ele) 
//            {
//                  return true; // Element found
//            } 
//         }
//      return false; // Element not found
// }
// let arr: number[] = [10, 20, 30, 40, 50];
// console.log(search(10, arr)); // Output: true
// console.log(search(100, arr)); // Output: false

// Example 5 :- A functioin takes an array and returns an array
function CaptaliseWord(array:string[]):string[]
{
    let result:string[]=[]
     for(let i=0;i<array.length;i++)
    {
        result[i] = array[i].toUpperCase();
    }
    return result;
}
let words:string[]=["maruthi","ramu"];
console.log(CaptaliseWord(words))
