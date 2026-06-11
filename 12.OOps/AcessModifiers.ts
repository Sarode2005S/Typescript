/* AcessModifiers
   - Used to control the visibility of class members (properties and methods)

   ---------------------------------------------
    Modifier     Description
   -----------------------------------------------
     public      Accessible from anywhere (default)
     private      Accessible only within the same class
     protected   Accessible in the class and its subclasses
*/

class PERSON {

    public name:string;
    protected age:number;
    private ssn:number;

    constructor(name:string,age:number,ssn:number){
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }

    displayInfo()
    {
        console.log("Name:-",this.name);
        console.log("Age:-",this.age);
        console.log("SSN:-",this.ssn)
    }
}

class Employee extends PERSON {    
      private empid:number;

      constructor(name:string,age:number,ssn:number,empid:number)
      {
             super(name,age,ssn)
             this.empid = empid;
      }
      showEmployeeDetails()
      {
        console.log("----Employee Details----")
        console.log("Name:-",this.name);
        console.log("Age:-",this.age);
        // console.log(this.ssn); Error:private property
        console.log("Id:-",this.empid);
      }
}

let emp = new Employee("John",29,2123433,101);
emp.displayInfo()
emp.showEmployeeDetails()

console.log(emp.name);
// console.log(emp.age); --> protected
// console.log(emp.ssn); --> private



   

