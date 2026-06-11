/*
   super() --> used to invoke parent class construcotr
   super --> used to invoke immedite parent class methods in java
   super --> cannot be used to invoke the parent class property .(In java possible) 
*/

class Parent {
    num:number = 10;
    constructor()
    {
        console.log("This is a parent class constructor")
    }
    display()
    {
        console.log("THis is dispaly() method from parent class")
    }
}

class Child extends Parent{

    num:number = 20; //overridden property

    constructor()
    {
        super(); // call the parent class constructor
        console.log("This is a child class constructor");
    }
    show()
    {  
        // console.log(super.num) -->Ts doesnt support .num too acess super class property directly like java does
        console.log(this.num)
        console.log("This is child class show() method");
    }
    //overidden method
    display()
    {
        console.log("This is display() from child class");
    }
}

let c1 = new Child();
c1.show()
c1.display()