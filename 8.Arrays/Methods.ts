/* Methods
   - Push() --> It is used to add singlr/multiple values at end of array.
     Syntax:- array.push(Ele1,Ele2,...,EleN);  
   - pop() --> It is used to remove elements from last from array.
     Syntax:- array.pop();
  ------------------------------------------------------------------------
   - shift() --> It removes first element from an array.
     Syntax:- array.shift()
   - unshift() --> It is used to add single/multiple element beginning of an array.
     Syntax:- array,unshift(Ele1,Ele2,...,EleN);
  ------------------------------------------------------------------------
   - Concat() --> It is useed to add two/more arrays.
                  It can be possible only with similar types. 
     Syntax:- array.concat(arr1,arr2,....,arrN);
  ------------------------------------------------------------------------
   - slice() ---> It is used to extract particular section of an array.
                  Starting index starts from Zero.
                  Ending index will be exclusive [end-1]
     Syntax:-array.slice(start,end)
   - splice() ---> It is used to add/removes elements from an array (from everywhere).
     Syntax:-array.slice(start,deletecount,item1,..itemN)
  ------------------------------------------------------------------------
   - IndexOf() --> It is used find the index of an element,if element not found then return -1
      Syntax:- array.Indexof(element) or array.IndexOf(searchelement,Starting index)
  ------------------------------------------------------------------------
   - Include() --> checks if an element exists or not (T/F)
     Syntax:- array.includes(element)
  ------------------------------------------------------------------------
   - toString() --> It converts array into string
      Syntax:- array.toString(); 
  ------------------------------------------------------------------------

*/

let numbers:number[] = [1,2,3,4,5];
let fruits:string[] = ["Mango","Apple","Grapes","Orange"];

// length((attribute) - used to find length of an array
console.log("Size of array:-",fruits.length)

// 1.push
numbers.push(6,7);
console.log("After push():-",numbers) // [1,2,3,4,5,6,7]

// 2.pop()
let remove = fruits.pop();
console.log("After pop():-",fruits);
console.log("Removed Element:-",remove);

// 3.shift()
let first = numbers.shift();
console.log("After Shift():-",numbers)
console.log("Removed Element:-",first);

// 4.unshift()
fruits.unshift("Kiwi","pear");
console.log("After unshift():-",fruits); //  [ 'Kiwi', ' pear', 'Mango', 'Apple', 'Grapes' ]

// 5.concat()
let combine = numbers.concat([8,9,10]);
console.log("Concatenated array:-",combine); //[2,3,4,5,6,7,8,9,10]

// 6.slice()
let extracted = fruits.slice(1,3) 
console.log("After slice():-",extracted); // [ 'pear', 'Mango' ] [1,3-1]

// 7.splice() - [ 'Kiwi', 'pear', 'Mango', 'Apple', 'Grapes' ]
// Example - 1
let removed = fruits.splice(1,2)
console.log("After splice:-",removed); // ['pear','Mango'];

// Example - 2
fruits.splice(1,0,'Pineapple','Dragon')
console.log("Added Element",fruits) // [ 'Kiwi', 'Pineapple', 'Dragon', 'Apple', 'Grapes' ]

// 8.indexof()
let DragonIndex = fruits.indexOf("Dragon");
console.log("Index of kiwi:-",DragonIndex) // 2

// Example - 2
let orangeIndex = fruits.indexOf("orange");
console.log("Index of ornange:-",orangeIndex) // -1


// 9.Include()
let have = fruits.includes("Grapes")
console.log(have) // True

// 10.tostring()
let numbersString = numbers.toString();
console.log("Converted array-->string:-",numbersString)

