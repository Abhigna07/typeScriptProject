The TypeScript Boolean types represent logical values like true or false. Logical values are used to control the flow of the execution within the program. As JavaScript offers both Boolean primitive and object types, TypeScript adds a type annotation. We can create a boolean primitive as well boolean object.

We can create a boolean object by using the Boolean() constructor with new keyword.

To convert a non-boolean value to boolean we should use Boolean() function or double NOT (!!) operator. We should not use Boolean constructor with new keyword.

**Syntax**

To declare a boolean value (primitive) in TypeScript we can use keyword "boolean".

```typescript
let varName: boolean = true;
```

In the above syntax, we declare a boolean variable varName and assign the value true.

To create a Boolean object we use the Boolean() constructor with new Keyword.

```typescript
const varName = new Boolean(value);
```

In the above syntax, the value is an expression to be converted to Boolean object. The Boolean() constructor with new returns an object containing the boolean value.

For example,

```typescript
const isTrue = new Boolean(true);
```

In the above example, isTrue holds value true while isFalse holds the value false.

**Type Annotations**

The type annotations in TypeScript is optional as TypeScript can infer the types of the variable automatically. We can use the boolean keyword to annotate the types of boolean variables.

```typescript
let isPresent : boolean = true; // with type annotation
let isPresent = true // without type annotation
```

Like variables, the function parameters and return type can also be annotated.

**Truthy and Falsy Values**

In TypeScript, falsy values are the values that are evaluated to false. There are six falsy values

```text
- false
- 0 (zero)
- Empty string ("")
- null
- undefined
- NaN
```

The all other values are truthy.

**Converting a non-boolean value to boolean**

All the above discussed falsy values are converted to false and truthy values are converted to true. To convert a non-boolean value to boolean, we can use the Boolean() function and double NOT (!!) operator.

**Using the Boolean() Function**

The Boolean() function in TypeScript converts a non-boolean value to boolean. It returns a primitive boolean value.

```typescript
let varName = Boolean(value);
```

The value is an expression to be converted to boolean.

**Example**

In the below example, we use the Boolean() function to convert a non-boolean value to boolean.

```typescript
const myBoolean1 = Boolean(10);
console.log(myBoolean1); // true
const myBoolean2 = Boolean("");
console.log(myBoolean2); // false
```

On compiling, the above code will produce the same code in JavaScript. On executing the JavaScript code will produce the following output

```text
true
false
```

**Using Double NOT (!!) Operator**

The double NOT (!!)operator in TypeScript converts a non-boolean value to boolean. It returns a primitive boolean value.

```typescript
let varName = !!(value);
```

The value is an expression to be converted to boolean.

**Example**

In the below example, we use the double NOT (!!) operator to convert a non-boolean value to boolean.

```typescript
const myBoolean1 = !!(10);
console.log(myBoolean1); // true
const myBoolean2 = !!("");
console.log(myBoolean2); // false
```

On compiling, the above code will produce the same code in JavaScript. On executing the JavaScript code will produce the following output

```text
true
false
```

**Boolean Operations**

The boolean operations or logical operations in TypeScript can be performed using the three logical operators, logical AND, OR and NOT operators. These operations return a boolean value (true or false).

**Example: Logical AND (&&)**

In the example below, we defined two boolean variables x and y. Then perform the logical AND (&&) of these variables.

```typescript
let x: boolean = true;
let y: boolean = false;
let result: boolean = x && y;
console.log(result); // Output: false
```

On compiling, it will generate the following JavaScript code.

```javascript
var x = true;
var y = false;
var result = x && y;
console.log(result); // Output: false
```

The output of the above example code is as follows

```text
false
```

**Example: Logical OR (||)**

In the example below, we perform logical OR (||) operation of the two boolean variables x and y.

```typescript
let x: boolean = true;
let y: boolean = false;
let result: boolean = x || y;
console.log(result); // Output: true
```

On compiling, it will generate the following JavaScript code.

```javascript
var x = true;
var y = false;
var result = x || y;
console.log(result); // Output: true
```

The output of the above example code is as follows

```text
true
```

**Example: Logical NOT (!)**

The logical NOT (!) operation of the boolean variable isPresent is performed in the below example.

```typescript
let isPresent: boolean = false;
let isAbsent:boolean = !isPresent;
console.log(isAbsent); // Output: true
```

On compiling, it will generate the same code in JavaScript.

The output of the above example code is as follows

```text
true
```

**Conditional Expression with Booleans**

**Example: If statement**

The below example shows how to use the conditional expression with boolean in if else statement.

```typescript
let age: number = 25;
let isAdult: boolean = age >= 18;
if (isAdult) {
  console.log('You are an adult.');
} else {
  console.log('You are not an adult.');
}
```

On compiling it will generate the following JavaScript code

```javascript
let age = 25;
let isAdult = age >= 18;
if (isAdult) {
    console.log('You are an adult.');
}
else {
    console.log('You are not an adult.');
}
```

The output of the above example code is as follows

```text
You are an adult.
```

**Example: Conditional Statement (Ternary Operator)**

Try the following example


```typescript
let score: number = 80;
let isPassing: boolean = score >= 70;
let result: string = isPassing ? 'Pass' : 'Fail';
console.log(result); // Output: Pass
```

On compiling, it will generate the following JavaScript code

```javascript
let score = 80;
let isPassing = score >= 70;
let result = isPassing ? 'Pass' : 'Fail';
console.log(result); // Output: Pass
```

The output of the above example code is as follows

```text
Pass
```

**TypeScript Boolean vs boolean**

The Boolean is not same as the boolean type. The Boolean does not refer to the primitive value. Whereas the boolean is primitive data type in TypeScript. You should always use the boolean with lowercase.

**Boolean Objects**

As we have seen above, we can create a Boolean object consisting boolean value using the Boolean constructor with new keyword. The Boolean wrapper class provides us with different properties and methods to work with boolean values.

**Boolean Properties**

The Boolean constructor and its prototype have these standard properties:

| Sr. No. | Property | Description |
| --- | --- | --- |
| 1 | `Boolean.length` | The number of parameters expected by the constructor; for `Boolean`, this is `1`. |
| 2 | `Boolean.name` | The name of the constructor function: `"Boolean"`. |
| 3 | `Boolean.prototype` | The prototype object from which Boolean wrapper objects inherit. |
| 4 | `Boolean.prototype.constructor` | A reference to the `Boolean` constructor. |

**Boolean Methods**

These are the standard methods defined directly on `Boolean.prototype`:

| Sr. No. | Method | Description |
| --- | --- | --- |
| 1 | `toString()` | Returns the Boolean value as the string `"true"` or `"false"`. |
| 2 | `valueOf()` | Returns the primitive Boolean value of a Boolean wrapper object. |

Boolean instances also inherit `toLocaleString()` from `Object.prototype`. `toSource()` is non-standard and is not available in many JavaScript runtimes. The `Boolean` constructor has no Boolean-specific static methods.