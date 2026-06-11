/* Modules
   - Modules in TypeScript are a way to organize and encapsulate code. 
   - They help in dividing large programs into smaller, manageable files and allow reusability
     by exporting and importing functionalities (like variables, functions, classes, etc.).
   - A module in TypeScript is just a file containing export and/or import statements.

   Why use Modules?
    • Code reusability
    • Better maintainability
    • Avoid name conflicts using scoped declarations

   How to Create and Use Modules?
    • Use the export keyword to expose code from a file (module).
    • Use the import keyword to bring in code from another 



*/

export let appName = "Calculator";

export function Add(a:number,b:number):number{
    return a+b;

}

export class Formatter
{
    static toUpper(str:string):string
    {
        return str.toUpperCase();
    }

}
