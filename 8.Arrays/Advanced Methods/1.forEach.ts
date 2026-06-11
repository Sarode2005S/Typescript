/* Advanced Methods
    1.forEach()
      - It exectues a function once for each array element.
      - It takes function as a parameter
      - Syntax:-
        array.forEach(function(currentvalue,index,array)
        {
               console.log(index,currrentvalue)
        })
      - currentValue --> The current element being processed in the array
      - index(optional) --> The index of hte current element beign processes in the array.
      - array(optional) --> The array the current elmenent belongs to.

*/

// Example - Get indexs of all fruits along with value
let fruit:string[] = ['apple','banana','grapes','kiwi']

console.log("printing fruits along with index using for loop..")
for(let i in fruit){
    console.log(i,fruit[i]);
}

console.log("----printing fruits along with index using forEach method----")
fruit.forEach(function(element,index){
    console.log(`${index}`,`${element}`);
})

// using arrow function
fruit.forEach((element,index)=>{
    console.log(`${index}`,`${element}`);
})

// Example 2 --> convert all fruits names into uppercase
fruit.forEach((element)=>{
    console.log(element.toUpperCase());
})