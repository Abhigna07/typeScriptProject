What is an Operator?
An operator defines some function that will be performed on the data. The data on which operators work are called operands.

The major operators in TypeScript can be classified as −

Arithmetic operators
Logical operators
Relational operators
Bitwise operators
Assignment operators
Ternary/conditional operator
String operator
Type Operator

Arithmetic Operators :

Assume the values in variables a and b are 10 and 5 respectively.

![alt text](image.png)

Additional arithmetic/unary operators:

- `**` (Exponentiation): raises the left operand to the power of the right operand.
- `+` (Unary plus): converts its operand to a number.
- `-` (Unary negation): changes the sign of a value.
- `+x` and `-x` are unary operators; `++x`/`x++` and `--x`/`x--` have different evaluation timing.

Relational Operators:

Relational Operators test or define the kind of relationship between two entities. Relational operators return a Boolean value, i.e., true/ false.

Assume the value of A is 10 and B is 20.

![alt text](image-1.png)

Difference between == and ===
== compares values and allows type conversion.
=== compares values without type conversion.

Similarly:

!= checks inequality with possible type conversion.
!== checks inequality without type conversion.

Logical Operators: 

Logical Operators are used to combine two or more conditions. Logical operators too return a Boolean value. Assume the value of variable A is 10 and B is 20.

![alt text](image-2.png)

Logical assignment operators are also available:

- `&&=` assigns the right operand only when the left operand is truthy.
- `||=` assigns the right operand only when the left operand is falsy.
- `??=` assigns the right operand only when the left operand is `null` or `undefined`.

The nullish coalescing operator (`??`) returns the right operand only when the left operand is `null` or `undefined`. It is not the same as `||`.

Bitwise Operators
Assume variable A = 2 and B = 3

![alt text](image-3.png)

Assignment Operators:

![alt text](image-4.png)

The remaining arithmetic, bitwise, and logical assignment operators are `%=` and `**=`, `<<=`, `>>=`, `>>>=`, `&=`, `|=`, `^=`, `&&=`, `||=`, and `??=`.

Miscellaneous Operators
The negation operator (-)

Changes the sign of a value. Lets take an example.

var x:number = 4 
var y = -x; 
console.log("value of x: ",x);   //outputs 4 
console.log("value of y: ",y);   //outputs -4

Other operators and expressions:

- Optional chaining (`?.`) safely accesses properties or calls methods when a value may be `null` or `undefined`: `user?.address?.city`.
- Nullish coalescing (`??`) selects a fallback when a value is `null` or `undefined`: `name ?? "Guest"`.
- Property access (`.`), element access (`[]`), and optional element access (`?.[]`) read values from objects.
- Spread (`...`) expands elements or properties; rest (`...`) collects function parameters or destructured values.
- `in` checks whether a property exists in an object.
- `delete` removes an object property.
- `void` evaluates an expression and returns `undefined`.
- `await` waits for a Promise; it is used in async functions and top-level await contexts.
- Comma (`,`) evaluates expressions from left to right and returns the final result.
- `!` is TypeScript's non-null assertion operator: `value!` tells the compiler that `value` is not `null` or `undefined`.
- `as` applies a TypeScript type assertion: `value as string`.
- `satisfies` checks a value against a type without changing it: `const config = {...} satisfies Config`.

String Operators: Concatenation operator (+)

operator when applied to strings appends the second string to the first. The following example helps us to understand this concept.

var msg:string = "hello"+"world" 
console.log(msg) // outputs helloworld

Template literals use backticks (`) and support string interpolation, but backticks are not an operator:

```typescript
const name: string = "world"
const msg: string = `hello ${name}` // "hello world"
```

Conditional Operator (?)
This operator is used to represent a conditional expression. The conditional operator is also sometimes referred to as the ternary operator. The syntax is as given below −

Test ? expr1 : expr2

Test − refers to the conditional expression

expr1 − value returned if the condition is true

expr2 − value returned if the condition is false

var num:number = -2 
var result = num > 0 ?"positive":"non-positive" 
console.log(result) // outputs non-positive

Type Operators
typeof operator
It is a unary operator. This operator returns the data type of the operand. Take a look at the following example −

var num = 12 
console.log(typeof num);   //output: number

instanceof
This operator can be used to test if an object is of a specified type or not. The use of instanceof operator is discussed in the chapter classes.

keyof
The `keyof` type operator creates a union of an object's property names:

```typescript
interface Person {
  name: string
  age: number
}

type PersonKeys = keyof Person // "name" | "age"
```