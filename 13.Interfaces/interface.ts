/* Interface 
   - An interface is a way to define the structure of an object.
   - It tells the complier what properties and types an object should have.
   - It is a bluepeint for object.
   - Syntax
     interface interName 
     {
          // properties
          // Abstract methods  
     }

   Abstract methods
   - It can be implemented using interface concept.
   - it has struture but there is no implementation

   Combinations
   - class extends class
   - Interface extends interface
   - Class implements Interface
   - Interface implements not Class 

                             DIFFERENCES BETWEEN CLASS & INTERFACE
   ----------------------------------------------------------------------------------------------------------------------------------------
    Feature       |                 Class                                   |      Interface
   ----------------------------------------------------------------------------------------------------------------------------------------
    Definition    |  Blueprint to create objects with implementation        |  Defines structure/type of an object with no implementation
    Contains      |  Properties, constructors, methods(with implementation) |  Only property and method signatures (no implementation)
    Instantiation |  Can be instantiated using new keyword                  |  Cannot be instantiated directly
    Inheritance   |  Supports single inheritance using extends              |  Supports multiple inheritance using implements
    Implements    |  A class can implement one or more interfaces           |  Interface cannot implement a class
    Modifiers     |  Supports access modifiers (public,private, protected)  |  Does not support access modifier
    ----------------------------------------------------------------------------------------------------------------------------------------
*/


// Example 1 :- Simple interface
interface person
{
    name:string;
    age:number;

}
let Student1:person = {
    name:'John',
    age:30
}
console.log("Name:-",Student1.name);
console.log("Age:-",Student1.age)
console.log(Student1) // { name: 'John', age: 30 }


// Example - 2 :- Optional properties (?)
interface EMPLOYEE 
{
    id:number;
    name:string;
    department?:string;
}
let emp1:EMPLOYEE = {
    id:101,
    name:'Maruthi',
}
let emp2:EMPLOYEE = {
    id:102,
    name:'Rakesh',
    department:"Sales"
}
console.log("----Emp-1 Details----")
console.log("Id;-",emp1.id);
console.log("Name:-",emp1.name);
console.log("Department:-",emp1.department);

console.log("----Emp-2 Details----")
console.log("Id;-",emp2.id);
console.log("Name:-",emp2.name);
console.log("Department:-",emp2.department);


// Example - 3 :- Readonly properties & Abstract method
interface Book
{
    title:string;
    readonly isbn:string;
    //Abstract method
    display():void
    
}
let B1:Book = {
    title:"Learn Playwright",
    isbn:"123-ABC",

    display(){
        console.log("----Book Details----")
        console.log("Title:-",B1.title)
        console.log("ISBN:-",B1.isbn)
    }
}
B1.display() // Display the book details

console.log("----After changing values----");
B1.title = "Learn Typescript";
// B1.isbn = "123-XYZ" --> Cannot assign to 'isbn' because it is a read-only property.
B1.display()


// Example - 4 :- Extending interface ()
interface Animal 
{
    name:string;
}
interface Dog extends Animal
{
    color:string;
}

let mydog:Dog = {
    name:"Buddy",
    color:"Brown"
}
console.log("----Dog Details----")
console.log("Name:-",mydog.name);
console.log("Color:-",mydog.color)


// Example - 5 :- class can be implement interface
interface Human 
{
    name:string;
    
    action():void;
}

class stu1 implements Human
{
    name: string; // inherited from interface Human
    age:number;   // Belong to stu1
    constructor(name:string,age:number) {
        this.name = name;
        this.age = age;
    }
    action()
    {
        console.log("Student is going to school...")
    }
}
let m1 = new stu1("Rocky",15);
console.log("Name:-",m1.name);
console.log("AGe:-",m1.age)
m1.action();