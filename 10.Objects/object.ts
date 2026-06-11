/* Objects
   - Generally everything around us is a object.
   - An object is a collection of attributes and behaviours.\
                        (or)
   - Object is a collection key and value pairs.
   - Different Ways to Create Objects in TS/JS
        1. Using object type (JS/TS)
        2. Inline Type Object (TS)
        3. Using type aliases (TS)
        4. Using Classes (JS/TS)

*/

// 1. Using Object Type - Directly define the value for vairable
let empolyee = {
    name:"John",
    age:30,
    salary:50000,
    job:"Engineer",
    getDetails:function():string{
        return `${this.name} is a ${this.job} earning ${this.salary}`
    }
    
}
console.log(empolyee.getDetails()) // calling method

// Acessing data using (.) notation
console.log("----Employee Details----")
console.log("Name:-",empolyee.name);
console.log("Age:-",empolyee.age);
console.log("Salary:-",empolyee.salary);
console.log("Job;-",empolyee.job)

// Acessing object - using square brackets
console.log(empolyee["name"],empolyee["age"])

// type of a object
console.log(typeof(empolyee))

// Modify the value
empolyee.job = "Software engineer";
console.log("Modified job is:--",empolyee.job)



// 2.Inline Type Object - We also define the datypes of the keys[TS]
//Limitation: Need to repeat the type structure for each object.
let student : {
     name:string,
     age:number,
     grade:string,
     getSummary:() => string
} =
{
    name:"Ramu",
    age:15,
    grade:"A",
    getSummary:function() 
    {
         return `${this.name} is ${this.age} years old and scored grade ${this.grade} `
    }
}
console.log(student.getSummary())

// 3. Using type aliases (TS) --> allows creating a new name for an existing the type
// Example - 1
type product = {
    name:string,
    price:number,
    getInfo:() => string
};

let book1:product = {
    name:"Java programming",
    price:2000,
    getInfo:function(){
        return `${this.name} costs ${this.price}`
    }
}
console.log(book1.getInfo()) //Java programming costs 2000

let book2:product = {
    name:"Python Programming",
    price:5000,
    getInfo:function(){
        return `${this.name} costs ${this.price}`
    }
}
console.log(book2.getInfo()) // Python Programming costs 5000

// Example 2 :- Intersection Types
type personal = {
    name:string,
    age:number
}
type contact = {
    email:string,
    contact:number
}
type candidate = personal & contact &
{
    getContactInfo:( )=>string;

}
let cand:candidate = {
     name:"Maruthi",
     age:30,
     email:"maruthi@gmail.com",
     contact:8977615493,
     getContactInfo:function() {
          return `${this.name} can be contacted at ${this.email} or ${this.contact}`
     }
}
console.log(cand.getContactInfo()) // Maruthi can be contacted at maruthi@gmail.com or 8977615493


// 4.Using Classes (JS ES16/TS)
class Person{

    firstname:string;
    middlename:string;
    constructor(firstname:string,middlename:string)
    {
        this.firstname = firstname;
        this.middlename = middlename
    }
    getFullname():string{
        return `${this.firstname} ${this.middlename}`
    }
}
let person1 = new Person("Sarode","Maruthi Rao") 
console.log("Full Name:-",person1.getFullname())
