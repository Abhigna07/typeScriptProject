The Type System represents the different types of values supported by the language. The Type System checks the validity of the supplied values, before they are stored or manipulated by the program. This ensures that the code behaves as expected. The Type System further allows for richer code hinting and automated documentation too.

TypeScript provides data types as a part of its optional Type System. The data type classification is as given below −

![alt text](image-5.png)

The Any type:

The any data type is the super type of all types in TypeScript. It denotes a dynamic type. Using the any type is equivalent to opting out of type checking for a variable.

Built-in types
The following table illustrates all the built-in types in TypeScript −

![alt text](image-6.png)

There is no integer type in TypeScript and JavaScript.

Now, lets understand each built-in data type in detail.

Number
In TypeScript, the number data type can store the integer, floating point, binary, decimal, hexadecimal, etc. numbers. However, all integers are represented as floating points in TypeScript.

ex:

In the code below, the age and marks both variables are of number type. The age variable contains the integer value and the marks variable contains the floating point value.

```typescript
// Integer number
let age: number = 30;
// Float number
let marks: number = 30.5;
```

String:

The string data type is used to store the text value.

You can define a string using three ways:

Using the single quote

Using the double quotes

Using the backticks

The backticks are used to create multiline or template strings.

Example:

In the code below, the first_name string is created using the single quote, and the last_name string is created using the double quotes. The full_name string is created using the backticks, which uses the template literals to create a string.

```typescript
let first_name: string = 'John';
let last_name: string = "Doe";
let full_name: string = `${first_name} ${last_name}`;
```

Boolean:

In TypeScript, Boolean data type allows you to represent logical entities. It stores the either true or false value. The boolean variables are mainly used with conditional statements like if-else or switch to execute a flow based on some logical value.

Example

In the code below, the isReady is a variable of boolean type, which contains the true value.

```typescript
let isReady: boolean = true;
```

Symbol:

The symbol is a primitive data type, which is mostly used to create unique values. It allows developers to create unique object keys that wont collide with any other keys.

Example:

Here, we have used the Symbol() constructor which returns the new unique key. We have used the UNIQUE_KEY as a key of the obj object.

```typescript
// Define a symbol
const UNIQUE_KEY = Symbol(); 
// Use the symbol as a property key in an object
let obj = {
[UNIQUE_KEY]: "SecretValue"
};
```

Null:

The null type in TypeScript represents the intentional absence of any object value. It is one of the primitive types and is typically used to indicate that a variable intentionally points to no object.

Example:

In the code below, the empty variable contains the null value.

```typescript
let empty: null = null;
```

Undefined:

The undefined data type represents the absence of value. When a variable is declared but is not initialized, it contains the undefined value.

Example:

In the code below, the undef variable contains the undefined value.


```typescript
let undef: undefined;
```

Null and undefined Are they the same?

The null and the undefined datatypes are often a source of confusion. The null and undefined cannot be used to reference the data type of a variable. They can only be assigned as values to a variable.

However, null and undefined are not the same. A variable initialized with undefined means that the variable has no value or object assigned to it while null means that the variable has been set to an object whose value is undefined.

Object:

The object is a non-primitive data type, which can contain any value that is not a number, string, boolean, symbol, null, or undefined. You can create an object using either object literal or Object() constructor.

Example:

In the code below, we have created the object using the object literal. The type of the person variable is an object. We have added the key-value pair between the curly braces (object literal).


```typescript
let person: object = {name: "Bob"};
```

Void:

The void type is used in the return type of functions that do not return a value. It signifies that there is no type at all.

Example:

Here, we have used the void data type with function to not return any value from the function.

```typescript
function log(): void {
console.log("log");
}
```

User-defined Types:

User-defined types include Enumerations (enums), classes, interfaces, arrays, and tuple. These are discussed in detail in the later chapters.

Array:

The array data type is a collection of the same elements. It stores the elements, which you can access or update using the array index that starts from 0.

The array of any data type can be defined as data_type[] or Array<data_type>, where <data_type> can be any primitive or non-primitive data type.

Example:

In the code below, we have defined the array of numbers which contains only 3 elements. The index of 1 is 0, the index of 2 is 1, and the index of 3 is 2.

```typescript
let numbers: number[] = [1, 2, 3];
```

Tuple:

Tuple types allow you to express an array with a fixed number of elements whose types are known, but need not be the same. This adds a level of safety when dealing with arrays that need to have a specific structure.

Example:

In the code below, the tuple variable can have an array of length 2 as a value. The first element of the tuple is of string type, and the second element of the tuple is of number type.

```typescript
let tuple: [string, number] = ["hello", 10];
console.log(tuple); // Output: ["hello", 10]
```

Enum:

An enumeration is a collection of related values that can be numeric or string values. enum makes it easy to handle sets of related constants in a more readable way.

Example:

In the code below, the Color enum contains the different colors. We can access the color using the enum name which is Color followed by a dot and color name value.

```typescript
enum Color {Red, Green, Blue}
let c: Color = Color.Green;
console.log(c); // Output: 1
```

what is difference between unknown and any?

Both any and unknown can hold values of any type, but they differ in how much TypeScript checks:

any disables type checking. You can use it as any type, even if that causes a runtime error.

unknown keeps type checking. You can store any value in it, but must check or narrow its type before using it.

```typescript
let flexible: any = "hello"
flexible.toFixed() // TypeScript allows this; it will fail at runtime

let safe: unknown = "hello"
safe.toFixed() // TypeScript error: check the type first

if (typeof safe === "string") {
  safe.toUpperCase() // Allowed after narrowing
}
```

Prefer unknown when you don’t yet know a value’s type. Use any only when you intentionally want to opt out of type safety.