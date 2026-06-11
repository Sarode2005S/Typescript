/*
    19. Find the length of a string.
    20. Convert a string to uppercase using toUpperCase.
    21. Convert a string to lowercase using toLowerCase.
    22. Get a character at a specific index using charAt().
    23. Find the position of a word using indexOf().
    24. Check if a string includes a word using includes().
    25. Check if a string starts with a specific word using startsWith().
    26. Check if a string ends with a specific word using endsWith().
    27. Replace a word in a sentence using replace().
    28. Split a sentence into words using split() and remove leading/trailing spaces using trim()   

*/



// 19. string length
let str21 = "Hello World";
console.log(str21.length);

// 20. toUpperCase
let str22 = "typescript";
console.log(str22.toUpperCase());

// 21. toLowerCase
let str23 = "TYPESCRIPT";
console.log(str23.toLowerCase());

// 22. charAt
let str24 = "Pavan";
console.log(str24.charAt(2));

// 23. indexOf
let str25 = "I love coding in TypeScript";
console.log(str25.indexOf("coding"));

// 24. includes
let str26 = "Beginner TypeScript Guide";
console.log(str26.includes("Guide"));

// 25. startsWith
let str27 = "Welcome to TS";
console.log(str27.startsWith("Welcome"));

// 26. endsWith
let str28 = "Learning TypeScript";
console.log(str28.endsWith("Script"));

// 27. replace
let str29 = "I love JavaScript";
console.log(str29.replace("JavaScript", "TypeScript"));

// 28. split + trim
let str30 = "   Hello World from TypeScript   ";
let words1 = str30.trim().split(" ");
console.log(words1);
