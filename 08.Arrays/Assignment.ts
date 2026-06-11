/*
    1. Add an element to the end of an array using push.
    2. Remove the last element from an array using pop.
    3. Remove the first element from an array using shift.
    4. Add elements at the beginning of an array using unshift.
    5. Concatenate two arrays using concat.
    6. Extract a subarray using slice.
    7. Insert and delete elements using splice.
    8. Find the index of a specific element using indexOf.
    9. Check if an element exists in an array using includes.
    10. Convert an array to a string using toString.
    11. Iterate through an array using forEach and print each element.
    12. Create a new array by doubling the values using map.
    13. Filter out odd numbers from an array using filter.
    14. Find the sum of all numbers using reduce.
    15. Check if at least one element is even using some.
    16. Check if all elements are positive using every.
    17. Remove duplicates from an array using filter and indexOf.
    18. Reverse an array.

*/

let arr:number[] = [10,20,30,40,50]

// 1.Add an element to the end of an array using push.
arr.push(60);
console.log("After push():-",arr) //[10,20,30,40,50,60]


// 2.Remove the last element from an array using pop.
let RemovedElement = arr.pop()
console.log("Removed Element:-",RemovedElement)
console.log("After Removing value:-",arr); //[10,20,30,40,50]


// 3.Remove the first element from an array using shift.
let FirstRemoved = arr.shift()
console.log("Starting Removed Element:-",RemovedElement) 
console.log("After shift():-",arr) // [ 20, 30, 40, 50 ]


// 4.Add elements at the beginning of an array using unshift
 arr.unshift(0,10)
console.log("After unshift():-",arr) // [0,10,20,30,40,50]


// 5.Concatenate two arrays using concat.
let concatenated = arr.concat([60,70,80])
console.log("After concatenation:-",concatenated) // [0,10,20,30,40,50,60,70,80]
console.log(arr)

// 6.Extract a subarray using slice.
let Extracted = arr.slice(2,5) 
console.log("After slice():-",Extracted)  //[20,30,40]

// 7. Insert and delete elements using splice.
let InsDel = arr.splice(1,4,1,2,3);
console.log("Removed and added elements:-",InsDel)
console.log('After Inserting and deleting elements',arr)

// 8.Find the index of a specific element using indexOf.
console.log("The index of '1':-",arr.indexOf(1)) // 1(present)

// 9. Check if an element exists in an array using includes.
console.log("The element [1] in array:-",arr.includes(1))

// 10.Convert an array to a string using toString.
console.log("Convert array-->string:-",arr.toString())



// 11. Iterate through an array using forEach and print each element.
console.log("---Using ForEach() method---")
let animals:string[] = ['Tiger','Lion','Cow','Sheep']
animals.forEach((element,index)=>{
    console.log(index,element)
})

// 12.Create a new array by doubling the values using map.
console.log("----Using Map() method---")
let nums1:number[] = [1,2,3,4,5];
let DoubleNum = nums1.map((element)=>{

    return (element+element)
})
console.log("Orginal Array:-",nums1)  // [1,2,3,4,5]
console.log("Doubled Numbers",DoubleNum)// [2,4,6,8,10]

// 13. Filter out odd numbers from an array using filter.
let OddNumbers = nums1.filter((num)=>{
    return num%2 !== 0;
})
console.log("Odd Numbers:-",OddNumbers)

// 14.Find the sum of all numbers using reduce.
let sum6 = nums1.reduce((total,element)=>{
     return total+element
})
console.log("Sum of elements in array:-",sum6)

// 15. Check if at least one element is even using some.
// Example 1 :- check array contains positive values
let hasPositive:boolean = nums1.some((element)=>{
    return element>0
});
console.log("Does array contians Positives:-",hasPositive)


// 16. Check if all elements are positive using every
let positivenumbers:number[] = [2,4,6,8,10];
let positive = positivenumbers.every((element)=>{
    return element > 0
})
console.log("All even numbers:-",positive)

// 17.Remove duplicates from an array using filter and indexOf.
let arr17 = [1, 2, 2, 3, 3, 4];
let unique = arr17.filter((item, index) => {
    return arr17.indexOf(item) === index
});
console.log(unique);


// 18. Reverse an array.
console.log("Reverse of an array:-",arr.reverse())