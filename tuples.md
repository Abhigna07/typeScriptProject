At times, there might be a need to store a collection of values of varied types. Arrays will not serve this purpose. TypeScript gives us a data type called tuple that helps to achieve such a purpose.

It represents a heterogeneous collection of values. In other words, tuples enable storing multiple fields of different types. Tuples can also be passed as parameters to functions.

**Syntax**

We can create a tuple using JavaScripts array syntax:

```typescript
const tupleName = [value1, value2, value3, ...valueN]
```

But we need to declare its type as a tuple.

```typescript
const tupleName: [type1, type2, type3, ...typeN] = [value1, value2, value3, ...valueN] 
```

**For Example**

```typescript
const myTuple: [number, string] = [10,"Hello"];
```

You can define a tuple first and then initialize,

```typescript
let myTuple: [number, string]; // declaring the tuple
myTuple = [10, "Hello"]; // initializing the tuple
```

**Make sure, the const tuple declared must be initialized.**

```typescript
// Valid: the const tuple is initialized when it is declared
const employee: [number, string] = [101, "Amit"];

// Invalid: a const tuple cannot be declared without an initial value
const employeeDetails: [number, string];
employeeDetails = [102, "Sneha"];
```

Only a `let` tuple can be declared first and initialized later:

```typescript
let employeeDetails: [number, string];
employeeDetails = [102, "Sneha"];
```

**Updating a Mutable Tuple and Using `as const`**

Declaring a tuple with `const` prevents assigning a new array to the variable, but it does not make the tuple elements readonly. Elements can still be updated as long as each assigned value matches the type at that position:

```typescript
const employee: [number, string] = [101, "Amit"];

employee[0] = 102;       // Valid: index 0 has type number
employee[1] = "Sneha";   // Valid: index 1 has type string
// employee[0] = "102";  // Error: index 0 must be a number
```

Methods such as `push()` are also allowed on a mutable tuple. The pushed value must match one of the tuple's element types. Although the declared tuple type lists two positions, `push()` can make the actual array longer at runtime:

```typescript
employee.push("Developer"); // Valid: string is one of the tuple's element types
console.log(employee);      // [102, "Sneha", "Developer"]
```

Use `as const` to create a readonly tuple whose element types are the exact literal values. Its elements cannot be reassigned, and mutating methods such as `push()` are unavailable:

```typescript
const fixedEmployee = [101, "Amit"] as const;

// fixedEmployee[0] = 102;          // Error: readonly tuple
// fixedEmployee.push("Developer"); // Error: push is unavailable on a readonly tuple
```

You can also mark the tuple type as `readonly` explicitly:

```typescript
const readonlyEmployee: readonly [number, string] = [101, "Amit"];

// readonlyEmployee[0] = 102;          // Error: tuple elements are readonly
// readonlyEmployee.push("Developer"); // Error: push is unavailable on a readonly tuple
```

You can also declare an empty tuple in Typescript and choose to initialize it later.

```typescript
var myTuple = []; 
myTuple[0] = 10;
myTuple[1] = "Hello";
```

**Accessing Values in Tuples**

Tuple values are individually called items. Tuples are index based. This means that items in a tuple can be accessed using their corresponding numeric index. Tuple items index starts from zero and extends up to n-1(where n is the tuples size).

**Syntax**

Following is the syntax to access the values in a tuple using its index −

```typescript
tupleName[index]
```

**Example: Simple Tuple**

```typescript
var myTuple: [number, string] = [10,"Hello"]; //create a tuple 
console.log(myTuple[0]) 
console.log(myTuple[1])
```

In the above example, a tuple, myTuple, is declared. The tuple contains values of numeric and string types respectively.

On compiling, it will generate the following code in JavaScript.

```javascript
var myTuple = [10, "Hello"]; //create a tuple 
console.log(myTuple[0]);
console.log(myTuple[1]);
```

Its output is as follows −

```text
10 
Hello
```
**Example: Empty Tuple**

We can declare an empty tuple as follows and then initialize it.

```typescript
var tup = [] 
tup[0] = 12 
tup[1] = 23 

console.log(tup[0]) 
console.log(tup[1])
```

On compiling, it will generate the same code in JavaScript.

Its output is as follows −

```text
12 
23 
```
**Tuple Operations**
Tuples in TypeScript supports various operations like pushing a new item, removing an item from the tuple, etc.

**Example**

```typescript
var myTuple: [number, string, string, string]; 
myTuple = [10,"Hello","World","typeScript"]; 
console.log("Items before push " + myTuple.length)

myTuple.push(12) // append value to the tuple 
console.log("Items after push " + myTuple.length) 
console.log("Items before pop " + myTuple.length)
 
// removes and returns the last item
console.log(myTuple.pop() + " popped from the tuple") 
console.log("Items after pop " + myTuple.length)
```

- The push() appends an item to the tuple

- The pop() removes and returns the last value in the tuple

On compiling, it will generate the following code in JavaScript.

```javascript
var myTuple;
myTuple = [10, "Hello", "World", "typeScript"];
console.log("Items before push " + myTuple.length);
myTuple.push(12); // append value to the tuple 
console.log("Items after push " + myTuple.length);
console.log("Items before pop " + myTuple.length);
// removes and returns the last item
console.log(myTuple.pop() + " popped from the tuple"); 
console.log("Items after pop " + myTuple.length);
```

The output of the above code is as follows −

```text
Items before push 4 
Items after push 5 
Items before pop 5 
12 popped from the tuple 
Items after pop 4
```

**Tuple Methods**

A tuple supports the array methods inherited from JavaScript. The method must still receive values compatible with the tuple's element types. Mutating methods change the tuple at runtime, but `readonly` tuples do not allow them.

| S.No. | Method / Property | Description | Readonly tuple |
| ---: | --- | --- | --- |
| 1 | `length` | Returns the number of elements in the tuple. | Allowed |
| 2 | `at()` | Returns the element at an index; negative indexes count from the end. | Allowed |
| 3 | `concat()` | Returns a new array containing the tuple elements and appended values. | Allowed |
| 4 | `copyWithin()` | Copies elements within the tuple and replaces existing elements. | Not allowed |
| 5 | `entries()` | Returns an iterator containing `[index, value]` pairs. | Allowed |
| 6 | `every()` | Returns `true` when every element satisfies a callback. | Allowed |
| 7 | `fill()` | Fills a range with a compatible value. | Not allowed |
| 8 | `filter()` | Returns a new array containing elements that satisfy a callback. | Allowed |
| 9 | `find()` | Returns the first element that satisfies a callback. | Allowed |
| 10 | `findIndex()` | Returns the index of the first element that satisfies a callback. | Allowed |
| 11 | `findLast()` | Returns the last element that satisfies a callback. | Allowed |
| 12 | `findLastIndex()` | Returns the index of the last element that satisfies a callback. | Allowed |
| 13 | `flat()` | Returns a new flattened array. | Allowed |
| 14 | `flatMap()` | Maps each element and then flattens the result by one level. | Allowed |
| 15 | `forEach()` | Executes a callback once for every element. | Allowed |
| 16 | `includes()` | Checks whether the tuple contains a value. | Allowed |
| 17 | `indexOf()` | Returns the first index of a value, or `-1`. | Allowed |
| 18 | `join()` | Joins the tuple elements into a string. | Allowed |
| 19 | `keys()` | Returns an iterator containing tuple indexes. | Allowed |
| 20 | `lastIndexOf()` | Returns the last index of a value, or `-1`. | Allowed |
| 21 | `map()` | Creates a new array by applying a callback to every element. | Allowed |
| 22 | `pop()` | Removes and returns the last element. | Not allowed |
| 23 | `push()` | Adds compatible values to the end of the tuple. | Not allowed |
| 24 | `reduce()` | Reduces the tuple elements to a single value from left to right. | Allowed |
| 25 | `reduceRight()` | Reduces the tuple elements to a single value from right to left. | Allowed |
| 26 | `reverse()` | Reverses the tuple elements in place. | Not allowed |
| 27 | `shift()` | Removes and returns the first element. | Not allowed |
| 28 | `slice()` | Returns a shallow copy of a selected range. | Allowed |
| 29 | `some()` | Returns `true` if at least one element satisfies a callback. | Allowed |
| 30 | `sort()` | Sorts tuple elements in place. | Not allowed |
| 31 | `splice()` | Removes or replaces elements and may change the tuple length. | Not allowed |
| 32 | `toLocaleString()` | Returns a locale-sensitive string representation. | Allowed |
| 33 | `toReversed()` | Returns a new tuple-like array with elements in reverse order. | Allowed |
| 34 | `toSorted()` | Returns a new sorted array without changing the original tuple. | Allowed |
| 35 | `toSpliced()` | Returns a copy with elements removed or replaced. | Allowed |
| 36 | `toString()` | Returns a comma-separated string representation. | Allowed |
| 37 | `unshift()` | Adds compatible values to the beginning. | Not allowed |
| 38 | `values()` | Returns an iterator containing tuple values. | Allowed |
| 39 | `with()` | Returns a copy with an element replaced by a compatible value. | Allowed |

```typescript
const product: [number, string] = [101, "Laptop"];

console.log(product.length);       // 2
console.log(product.join(" - "));  // "101 - Laptop"
console.log(product.map(String));  // ["101", "Laptop"]
console.log(product.includes(101)); // true
```

For a tuple that must not change, use `readonly`:

```typescript
const product: readonly [number, string] = [101, "Laptop"];

product.push("Available"); // Error: push does not exist on a readonly tuple
product.pop();             // Error: pop does not exist on a readonly tuple
product[0] = 102;          // Error: readonly tuple elements cannot be changed
```

**Updating Tuples**

Tuples are mutable which means you can update or change the values of tuple elements.

**Example**

```typescript
var myTuple: [number, string, string, string]; // define tuple
myTuple = [10,"Hello","World","typeScript"]; // initialize tuple
console.log("Tuple value at index 0 " + myTuple[0]) 
//update a tuple element 
myTuple[0] = 121     
console.log("Tuple value at index 0 changed to   " + myTuple[0])
```

On compiling, it will generate the following code in JavaScript.

```javascript
var myTuple; // define tuple
myTuple = [10, "Hello", "World", "typeScript"]; // initialize tuple
console.log("Tuple value at index 0 " + myTuple[0]);
//update a tuple element 
myTuple[0] = 121;
console.log("Tuple value at index 0 changed to   " + myTuple[0]);
```

The output of the above code is as follows −

```text
Tuple value at index 0 10 
Tuple value at index 0 changed to 121
```

**Destructuring a Tuple**

Destructuring refers to breaking up the structure of an entity. TypeScript supports destructuring when used in the context of a tuple.

**Example**

```typescript
var a: [number, string] = [10,"hello"];
var [b, c] = a;
console.log( b );    
console.log( c );
```
On compiling, it will generate following JavaScript code.

```javascript
var a = [10, "hello"];
var b = a[0], c = a[1];
console.log(b);
console.log(c);
```
Its output is as follows −

```text
10
hello
```
**Function Parameters and Tuple Types**

We can define a function to accept explicitly a tuple type. So while calling the function we pass the tuple as argument.

**Example**

```typescript
function processData(data: [string, number]): void {
    const [name, age] = data;
    console.log(`Name: ${name}, Age: ${age}`);
}
let data: [string, number] = ["John", 32]
processData(data);
```

We defined here a function processData() that accepts a parameter of tuple type. Inside the function we use tuple destructuring to get the constituent elements. We call the function passing a tuple as argument.

On compiling, it will generate the following JavaScript code.

```javascript
function processData(data) {
    const [name, age] = data;
    console.log(`Name: ${name}, Age: ${age}`);
}
let data = ["John", 32];
processData(data);
```
The output of the above code is as follows −

```text
Name: John, Age: 32
```

**Note: Mutating Methods and Tuple Types**

TypeScript checks a direct assignment against the type of the specific tuple position. However, mutating array methods do not check whether every changed position retains its declared type:

```typescript
const pair: [number, string] = [10, "hello"];

// pair[0] = "world"; // Error: index 0 must be a number
pair.fill("world");   // Allowed: string is one of the tuple's element types
console.log(pair);    // ["world", "world"]
```

TypeScript still treats `pair[0]` as a `number`, even though it is a string at runtime. Similarly, `copyWithin()` and `splice()` can place values in positions with incompatible declared types. Use a `readonly` tuple to prevent these mutations through the tuple reference.




