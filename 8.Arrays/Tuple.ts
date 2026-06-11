/* Tuple
    - It is a special type of an Array
    - It is used to fixed length array where each element has a specifc type.
    - It helps in storing multiple fields of different datatypes together. 

*/

// Example - 1 :- Only 2 values 
let person:[string,number] = ['John',56]
console.log(person[0]);
console.log(person[1]);

// Example - 2 :- Multiple values
let user:[number,string,boolean,number,string] = [10,"Maruthi",true,101,"Welcome"];

// Example - 3 :- Iterating using for loop
console.log("----Using simple for loop----")
for(let i=0;i<user.length;i++)
{
    console.log(user[i])
}

// Example - 4 :- Iterating using for-in loop
console.log("----Using for-in loop----")
for(let i in user)
{
    console.log(user[i])
}

// Example - 5 :- Iterating using for-of loop
console.log("----Using for-of loop----")
for(let elements of user)
{
    console.log(elements)
}

// Example - 6 :- Tuple Array (Array of Tuple)
let students:[number,string][] = [ [101,'john'],[102,'peter'] ]