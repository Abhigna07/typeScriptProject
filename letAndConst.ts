let carname: string = "Brezza";
let carprice: number = 1000000;
console.log(carname);
console.log(carprice);


let bool: boolean = true;
if (bool) {
    var test: string = 'Hello';
    let result: number = 10;
    console.log(result); // It can have accessed only in this block
}
console.log(test);
// console.log(result); // Can't access variable outside of the block.

let animal: string = "cat";
//let animal: string = "dog"; 
// Error: Cannot redeclare block-scoped variable 'animal'
console.log(animal); // Output: cat


let booli: boolean = false;
// If the boolean is true, the variable num will be 1, otherwise it will be 2
if (booli) {
    let num: number = 1;
    console.log(num);
} else {
    let num: number = 2;
    console.log(num);
}

//

var animalName : string = 'cat';
console.log("Before change: " + animalName)
var animalName: string = 'Dog'
console.log("After change: " + animalName)
animalName = 'Pig'
console.log("After re assigning: " + animalName)


let fruitName : string = 'Apple';
console.log("Before change: " + fruitName)
fruitName = 'Mango'
console.log("After re assigning: " + fruitName)

// Define a constant variable in TypeScript
const lang: string = 'TypeScript';
const PI: number = 3.14;
console.log(`Language: ${lang}`);
console.log(`Value of PI: ${PI}`);

if (true) {
    const PI: number = 3.14;
    console.log(PI);
    //const PI: number = 3.14; Error: Cannot redeclare block-scoped variable 'PI'.
    //PI = 3.15; Error: Cannot assign to 'PI' because it is a constant.
}
//--------
var trueValue : boolean = true;
var treeName : string = 'Eucalyptus'

if(trueValue)
{
var treeName : string = 'MedicinalPlant'
}

console.log('Final Tree name : ' + treeName);

// -------
let trueCond : boolean = true;
let tree : string = 'Eucalyptus'
console.log("Before assignment : " + tree);

if(trueCond)
{
let tree : string = 'MedicinalPlant'
console.log("After assignment : " + tree);
}

tree = 'Weed';
console.log("After loop assignment : " + tree);
