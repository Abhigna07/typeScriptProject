"use strict";
let carname = "Brezza";
let carprice = 1000000;
console.log(carname);
console.log(carprice);
let bool = true;
if (bool) {
    var test = 'Hello';
    let result = 10;
    console.log(result); // It can have accessed only in this block
}
console.log(test);
// console.log(result); // Can't access variable outside of the block.
let animal = "cat";
//let animal: string = "dog"; 
// Error: Cannot redeclare block-scoped variable 'animal'
console.log(animal); // Output: cat
let booli = false;
// If the boolean is true, the variable num will be 1, otherwise it will be 2
if (booli) {
    let num = 1;
    console.log(num);
}
else {
    let num = 2;
    console.log(num);
}
//
var animalName = 'cat';
console.log("Before change: " + animalName);
var animalName = 'Dog';
console.log("After change: " + animalName);
animalName = 'Pig';
console.log("After re assigning: " + animalName);
let fruitName = 'Apple';
console.log("Before change: " + fruitName);
fruitName = 'Mango';
console.log("After re assigning: " + fruitName);
// Define a constant variable in TypeScript
const lang = 'TypeScript';
const PI = 3.14;
console.log(`Language: ${lang}`);
console.log(`Value of PI: ${PI}`);
if (true) {
    const PI = 3.14;
    console.log(PI);
    //const PI: number = 3.14; Error: Cannot redeclare block-scoped variable 'PI'.
    //PI = 3.15; Error: Cannot assign to 'PI' because it is a constant.
}
var trueValue = true;
var treeName = 'Eucalyptus';
if (trueValue) {
    var treeName = 'MedicinalPlant';
}
console.log('Final Tree name : ' + treeName);
let trueCond = true;
let tree = 'Eucalyptus';
console.log("Before assignment : " + tree);
if (trueCond) {
    let tree = 'MedicinalPlant';
    console.log("After assignment : " + tree);
}
tree = 'Weed';
console.log("After loop assignment : " + tree);
