//Declare its type and value in one statement.
var nameValue:string = "John"; 
/*Declare its type but no value.
In this case, the variable will be set to undefined.*/
var nameValue1:string;
/*
Declare its value but no type. 
The variable type will be set to the data type of the assigned value.
*/
var nameValue2 = 2;

/*
Declare neither value not type. 
In this case, the data type of the variable will be any and will be initialized to undefined.
*/

var nameValue3;

console.log(nameValue);
console.log(nameValue1);
console.log(nameValue2);
console.log(nameValue3);

/*
Not valid 
if we attempt to assign a value to a 
variable that is not of the same type. 
Hence, TypeScript follows Strong Typing. 
The Strong typing syntax ensures that the
types specified on either side of the assignment operator (=) are the same

We get compile time error here

*/

// var num:number = "hello"

/*Type Assertion in TypeScript
<number><any>str is a double type assertion:
 It tells TypeScript to treat str as any first, then as number. 
 The any is there to bypass TypeScript’s check because a direct assertion from string to number is usually rejected.
*/
var str = '1' 
var str2:number = <number> <any> str   //str is now of type number 
console.log(typeof(str2))

/*
Inferred Typing in TypeScript:
TypeScript encourages declaring a variable without a type. 
In such cases, the compiler will determine the type of the variable on the basis of the value assigned to it. 
TypeScript will find the first usage of the variable within the code, determine the type to which it has been initially set and then assume the same type for this variable in the rest of your code block.

*/

var num = 2;    // data type inferred as  number 
console.log("value of num "+num); 
num = "12"; // error TS2011: Cannot convert 'string' to 'number'.
console.log(num);

var global_num = 12; //global variable 
class Numbers {

 num_val = 13; //class variable 
 static sval = 10;//static field 

 storeNum() : void {
 var local_num = 14; 

 }


}

console.log("Global num: " + global_num )
console.log(Numbers.sval)   //static variable  
var obj = new Numbers(); 
console.log("Global num: "+obj.num_val) 
console.log(local_num)//error TS2095: Could not find symbol 'local_num'.

