/* String Methods
   1.length
     - It is used to length of the string
     - Syntax:- str.length

   2.toUpperCase() and toLowerCase()
     - toUpperCase() --> It is used to convert string into uppercase.
       Syntax:- str.toUpperCase();
     - toLowerCase() --> It is used to convert string into lowercase.
        Syntax:- str.toLowerCase();

    3.charAt() and indexOf()
      - charAt() --> It takes index as input returns character at specified index.
        Syntax:- str.charAt(index);
      - indexOf() --> It takes character as input and returns index.
        Syntax:- str.indexOf('string');

    4.substring()
      - It is used to capture substring from orginal string.
        Syntax:- str.substring(startindex,lastindex) -lastindex-1
    
    5.includes()
      - It returns true if searchString present in mainstring.
        Syntax:- str.substring("searchString")

    6.startsWith() and endsWith()
      - startsWith() --> Returns true if searchstring is start mentioned in mainstring
        Syntax:- str.startsWith('searchstring');
      - endssWith() --> Returns true if searchstring is ends mentioned in mainstring
        Syntax:- str.endsWith('searchstring');
    
    7.replace()
      - It is used to replace the string in a mainstring
      - Syntax:- str.replace("Search value","replace value")
             Search value --> A string or regular expression to search for.
             replace value --> A string or regular expression to search for.
    8.split()
      - It will break the string into multiple parts based on delimeter,return an array.
      - Syntax:- str.split();
    
    9.trim() & trimStart() & trimEnd()
      - trim() --> It is usd to remove spaces at the beginning and end of the string.
        Syntax:- str.trim();
      - trimStart() --> It is used to remove spaces at the beginning of the string.
        Syntax:- str.trimStart();
      - trimStart() --> It is used to remove spaces at the end of the string.
        Syntax:- str.trimEnd();

    10.concat()
       - It is used to contact more than one string.
         Syntax:-str1.concat(str2)
                 str1.concat(str2).concat(str3)

*/

let str:string = "Hello,Maruthi!";

// 1.length --> used to find length of string
console.log("The length of a string:-",str.length);

// 2.toUpperCase() and toLowerCase()
console.log("The uppercase of string:-",str.toUpperCase()) //HELLO,MARUTHI
console.log("The uppercase of string:-",str.toLowerCase()) // hello,maruthi

// 3.charAt() and indexOf()
console.log("Character at 0th index:-",str.charAt(0))
console.log("Index of 'M' is:-",str.indexOf("M"))

// 4.substring()
console.log(`The substring 'Hello':-${str.substring(1,5)}`)

// 5.inculdes()
console.log(str.includes("Hell")) // true

// 6.startswith() and endwith()
console.log("The 'Hello,Maruthi!' starts with 'Hello':-",str.startsWith("Hello"));
console.log("The 'Hello,Maruthi!' starts with '!':-",str.endsWith("!"));

// 7.Replace()
// Hello,Maruthi! ---> Hello,Typescript
console.log("Replaced string:-",str.replace("Maruthi","Typescript"));

// 8.split()

// Example - 1
let words2:string[] = str.split("")
console.log('After spillting a string:-',words2)

// Example - 2
let mystring:string = "abc@gmail.com,xyzabc";
console.log(mystring.split(","))


// 9.trim(),trimStart(),trimEnd()
mystring = "   Welcome to my world   "
console.log("Orginal String:-",mystring)
console.log("Applying trim:-",mystring.trim())
console.log("Applying trim:-",mystring.trimStart())
console.log("Applying trim:-",mystring.trimEnd())

// 10.concat()
let ms1:string = "Good Morning,";
let ms2:string = "John"
let ms3:string ="!"
console.log("Ater concatenation:-",ms1.concat(ms2))
console.log(ms1.concat(ms2).concat(ms3)) // more than one string


//String Immutability
//Strings are immutable – once created, they can’t be changed. Methods return new strings:
let original = "Hello";
let modified = original.concat(", World!");
// original is still "Hello"


// Multi-line Strings
// Using backticks allows strings to span multiple lines:
let multiLine = `Line one
Line two
Line three`;
