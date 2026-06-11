
let v:number = 1
let sum9:number = 0
while(v<=10){
    sum9 =sum9+v;
    v++;
    
}
console.log("Sum of natural Numbers:-",sum9)

// sum=0+1 = 1  => v=1
// sum=1+2 = 3  => v=2
// sum=3+3 = 6  => v =3
// sum=6+4 = 10 => v=4
// sum=10+5 = 15 => v=5
// sum=15+6 = 21 => v=6
// sum=21+7 = 28 => v=7
// sum=28+8 = 36 => v=8
// sum=36+9 = 45 => v=9
// sum=45+10 = 55 => v=55

// Continue 
for(let i=1;i<=20;i++){
    if(i%2 == 0){
       continue; // Even number are skipped
    }
    console.log(i)
}

console.log("Skip multiple of 5")
let m:number = 1
while(m<=30){
    m=m+1;
    if(m%5==0){
        continue;
    }
    console.log(m)
    
}


// Break
/*
  21. Write a program to find and print the first even number between 1 and 10 using a for
      loop. Use the break statement to exit the loop as soon as you find the first even number. 
*/
for(let i=1;i<10;i++){
     if(i%2 == 0){
        console.log('First Even Number:-',i)
        break;
     }
   
}
/* 
  22.Write a program to print numbers from 1 to 30. Stop printing and exit the loop when you
     find a number greater than 15. Use the break statement within a for loop.
 */
for(let i=1;i<=30;i++){
    if(i>=15){
        break; // if number >=15 stop and exit loop
    }
    console.log(i)
}









