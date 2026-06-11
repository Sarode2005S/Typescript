/* Inheritence
   - It is a process in which aa child class is dervived from parent class.
   - A class can reuse the properties and methods of another class.
   - Inheritence allows you to reuse the functionality of an exisitng class without reqriting it.

   Method Overiding in inheritence
   - A child class redefinr the method present in parent class.
   - The method must have same name,return type,parameters

*/

class car{

     name:string;
     color:string;
     model:string;

    constructor(name:string,color:string,model:string)
    {
        this.name = name;
        this.color = color;
        this.model = model;
    }

    start()
    {
        console.log("Car Started...")
    }

    stop()
    {
        console.log("Car Stopped...")
    }

    displayInformation()
    {
        console.log("----Car Details----")
        console.log("Name:-",this.name);
        console.log("color:-",this.color);
        console.log("model:-",this.model);
    }
}

class Honda extends car{

    year:number;

    constructor(name:string,color:string,model:string,year:number)
    {
        super(name,color,model) // to extends the proeprties of parent class
        this.year= year;
        
    }
    
    // Method overiding
    start()
    {
        console.log("Honda Started...")
    }

    Yom()
    { 
        console.log("----Honda Details----")
        console.log("Name:-",this.name);
        console.log("color:-",this.color);
        console.log("model:-",this.model);
        console.log("Year Of manufacture:-",this.year)
    }

}

class Maruthi extends car{

    year:number;

    constructor(name:string,color:string,model:string,year:number)
    {
        super(name,color,model) // to extends the proeprties of parent class
        this.year= year;
        
    }
    
    // Method overiding
    start()
    {
        console.log("Honda Started...")
    }

    Yom()
    { 
        console.log("----Maruthi Details----")
        console.log("Name:-",this.name);
        console.log("color:-",this.color);
        console.log("model:-",this.model);
        console.log("Year Of manufacture:-",this.year)
    }

}

// Honda Object
let honda = new Honda("Honda","Red","Honda city",2024) 
honda.Yom()
honda.start() // Honda class
honda.stop() // Parent class method
// honda.displayInformation() // Parent class

// Maruthi Object
let maruthi = new Maruthi("Maruthi",'Blue',"Suzki",2023)
maruthi.Yom()
maruthi.start()
maruthi.stop() // Parent class Method
maruthi.displayInformation() // Parent class
