/* Class
    - Class is a template/blurprint of an object.
    - It contains properties nad methods.
    - Constructor is used to assign data to the properties
   
*/


/*  Readonly 
      • Read-only properties cannot be changed after initialization.
      • Use the readonly keyword.
      • Useful for constants or values that shouldn't be modified.
*/
class Car {
     readonly Brand:string;
     color:string;
     cost:number;

    // constructor - used to assign data to the properties
     constructor(Brand:string,color:string,cost:number){
        this.Brand = Brand;
        this.color = color;
        this.cost  = cost;
     }

    // Methods
    CarDetails(){
        console.log("----Car Details----");
        console.log("Name:-",this.Brand);
        console.log("Color:-",this.color);
        console.log("Cost:-",this.cost)
    } 
}
let c = new Car("Toyato","White",2000000);
c.CarDetails()
//c1.Brand = "Benz" --> Cannot assign to 'Brand' because it is a read-only property. 


/* Optional 
      • Optional properties are not required when creating an object.
      • Defined using the ? symbol.
      • Useful when a property is not always needed
*/
class Student {
    id:number;
    name:string;
    email?:string;

    // constructor - used to assign data to the properties
    constructor(id:number,name:string,email?:string)
    {
        this.id    = id;
        this.name  = name;
        this.email = email;
    }

    StudentDetails(){
        console.log(`----Student Details----`)
        console.log("Id:-",this.id);
        console.log("Name:-",this.name);
        if (this.email)
          console.log("Email:-",this.email)
        else
            console.log("Email is not provied")
    }
}
let s1 = new Student(101,"Raju","raju@gmail.com")
let s2 = new Student(102,"Rakesh")
s1.StudentDetails()
s2.StudentDetails()

/* static properties and methods 
    • Static properties/methods are common/shared all the objects.
    • Static propertis/methods can be accessed through class name directly.
    • Static properties/methods can be modified using any objects.
*/

class MathPi {
    static pi = 3.14;
    static Square(r:number):number{
        return this.pi*r*r 
    }
}
console.log("The value of pi*r*r:-",MathPi.Square(5))

































// class Student {
//     readonly id:number; // readonly
//     name:string;
//     email?:string; // Optional
//     static schoolName:string // belongs to all objects
    
//     // constructor - used to assign data to the properties
//     constructor(id:number,name:string,email?:string){
//         this.id = id;
//         this.name = name;
//         this.email = email; // if not provided it is undefined
//     }

//     // Method
//     displayInfo(){
//         console.log("Student Id:-",this.id)
//         console.log("Student Name:-",this.name)
//         if(this.email)
//             console.log("Student Email:-",this.email)
//         else
//             console.log("Email is not provided")
//     }
// }
// let s1 = new Student(1,"Maruthi","abc@gmail.com")
// let s2 = new Student(2,"John")

// // Display Student Info
// s1.displayInfo()
// s2.displayInfo()

// // Try to modify the sid of object-1
// //s1.id = 23 //annot assign to 'id' because it is a read-only property.
