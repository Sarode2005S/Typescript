/* Class Overloading
   - Constructor Overloading
   - Method Overloading
*/

class Calculator{
     
    // Constructor Overlaoding --> 1/more construcottr with same name but different parameter lists
    constructor(); // default COnstructor
    constructor(a:number,b:number); //parameterised constructor

    constructor(a?:number,b?:number)
    {
        if(a !==undefined && b!!==undefined)
            console.log("Sum of a & b:-",a+b)
        else
            console.log("Defalut constructor called.")
    }

    // Method Overloading --> one/more methods with same name but differnet parameter lists
    add(a:number,b:number):number;
    add(a:number,b:number,c:number):number;

    add(a:number,b:number,c?:number):number
    {
        if (c !== undefined)
        {
            return a+b+c;
        } 

        return a+b

    }
      
    
}
// Constructor overloading
let calc1 = new Calculator(10,20);
let calc2 = new Calculator();

// Method Overloading
console.log("Adding 3 number",calc1.add(10,20,30));
console.log("Adding 2 numbers:-",calc2.add(10,20));
