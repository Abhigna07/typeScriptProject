**TypeScript - Numbers**

TypeScript like JavaScript supports numeric values as Number objects. A number object converts numeric literal to an instance of the number class. The Number class acts as a wrapper and enables manipulation of numeric literals as they were objects.

TypeScript number type represents the numeric values. All the numbers are represented as the floating point values. TypeScript also supports the binary, octal and hexadecimal numbers introduced in ECMAScript 2015.

In TypeScript, we can create a number primitive as well as Number object

**Syntax**

We can declare a variable of number type using colon (:) after the variable name followed by number −

```typescript
let varName: number = value;
```

In the above syntax, we declared a variable named varName of number type. Here value is the any numeric value such as decimal, binary, octal or hexadecimal numbers.

We can create the Number object. To create a Number object we can use the Number() constructor as follows −


```typescript
var var_name = new Number(value)
```

In case a non-numeric argument is passed as an argument to the Numbers constructor, it returns NaN (NotaNumber)

The type 'Number' is a wrapper object but type 'number' is a primitive. Prefer using 'number' when possible. Type 'Number' is not assignable to type 'number'.

**Creating Number Types**

In the below example, we created a variable count of number type. We assigned 10 to the count.

```typescript
let count: number = 10;
console.log(count);
```

On compiling, it will generate the following JavaScript code.

```javascript
let count = 10;
console.log(count);
```

The output is as follows −

```text
10
```

We can also assign float, binary, octal and hexadecimal values to a variable of number type. Look at the below TypeScript code snippet

```typescript
let decNum: number = 10.6; // floating point number
let binNum: number = 0b101001; // binary number
let octNum: number = 0o45; // octal number
let hexNum: number = 0x80fd; // hexadecimal number
```
**Creating Number Object**

```typescript
const count = new Number(10);
console.log(count);
console.log(typeof count);
```

On compiling, it will generate the same JavaScript code.

The output of the above example code is as follows

```text
[Number: 10]
Object
```

**Number Properties**

The following table lists a set of properties of the Number object −

| S.No. | Property | Description |
| --- | --- | --- |
| 1 | `EPSILON` | The difference between 1 and the smallest floating-point value greater than 1: approximately `2.220446049250313e-16`. |
| 2 | `MAX_SAFE_INTEGER` | The largest integer that can be represented safely: `9007199254740991` (`2^53 - 1`). |
| 3 | `MAX_VALUE` | The largest finite number JavaScript can represent: approximately `1.7976931348623157E+308`. |
| 4 | `MIN_SAFE_INTEGER` | The smallest integer that can be represented safely: `-9007199254740991` (`-(2^53 - 1)`). |
| 5 | `MIN_VALUE` | The smallest positive number JavaScript can represent: approximately `5E-324`. |
| 6 | `NaN` | Represents a value that is not a number. |
| 7 | `NEGATIVE_INFINITY` | Represents negative infinity, a value less than any finite number. |
| 8 | `POSITIVE_INFINITY` | Represents positive infinity, a value greater than any finite number. |
| 9 | `prototype` | A static property of the Number object. Use the prototype property to assign new properties and methods to the Number object in the current document. |
| 10 | `constructor` | Returns the function that created this object's instance. By default, this is the Number object. |

**Example**

```typescript
console.log("TypeScript Number Properties: "); 
console.log("Maximum value that a number variable can hold: " + Number.MAX_VALUE); 
console.log("The least value that a number variable can hold: " + Number.MIN_VALUE); 
console.log("Value of Negative Infinity: " + Number.NEGATIVE_INFINITY); 
console.log("Value of Positive Infinity:" + Number.POSITIVE_INFINITY);
```

On compiling, it will generate the same code in JavaScript.

Its output is as follows −

```text
TypeScript Number Properties:  
Maximum value that a number variable can hold: 1.7976931348623157e+308 
The least value that a number variable can hold: 5e-324 
Value of Negative Infinity: -Infinity 
Value of Positive Infinity:Infinity
```

**Example: NaN**

```typescript
var month = 0 
if( month<=0 || month >12) { 
   month = Number.NaN 
   console.log("Month is "+ month) 
} else { 
   console.log("Value Accepted..") 
}
```
On compiling, it will generate the same code in JavaScript.

Its output is as follows −

```text
Month is NaN
```

**Example: prototype**

TypeScript merges the Employee interface and class because they share the same name:

The class creates Employee instances and defines id and name.
The interface adds email to the instance’s TypeScript type, so emp.email is type-checked.
Employee.prototype.email = ... supplies email at runtime. Instances inherit it from the prototype; the interface itself creates no JavaScript.
So each employee instance can access id, name, and the shared email property.

```typescript
interface Employee {
    email: string;
}

class Employee {
    constructor(public id: number, public name: string) {}
}

Employee.prototype.email = "smith@abc.com";

const emp = new Employee(123, "Smith");
console.log("Employee's Id:", emp.id);
console.log("Employee's name:", emp.name);
console.log("Employee's Email ID:", emp.email);
```
The `Employee` interface tells TypeScript that instances have an `email` property, which is provided by the prototype. A JavaScript equivalent is −

```javascript
class Employee {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}

Employee.prototype.email = "smith@abc.com";

const emp = new Employee(123, "Smith");
console.log("Employee's Id: " + emp.id);
console.log("Employee's name: " + emp.name);
console.log("Employee's Email ID: " + emp.email);
```

Its output is as follows −

```text
Employee's Id: 123 
Employee's name: Smith 
Employee's Email ID: smith@abc.com
```

**Number Methods**

The Number object provides instance methods and static methods. Some commonly used methods are listed below −

| S.No. | Method | Description |
| --- | --- | --- |
| 1 | `toExponential()` | Forces a number to display in exponential notation, even if the number is in the range in which JavaScript normally uses standard notation. |
| 2 | `toFixed()` | Formats a number with a specific number of digits to the right of the decimal. |
| 3 | `toLocaleString()` | Returns a string value version of the current number in a format that may vary according to a browser's local settings. |
| 4 | `toPrecision()` | Defines how many total digits (including digits to the left and right of the decimal) to display of a number. A negative precision will throw an error. |
| 5 | `toString()` | Returns the string representation of the number's value. The function is passed the radix, an integer between 2 and 36 specifying the base to use for representing numeric values. |
| 6 | `valueOf()` | Returns the number's primitive value. |
| 7 | `Number.isFinite()` | Checks whether a value is a finite number without converting it to a number. |
| 8 | `Number.isInteger()` | Checks whether a value is a finite number with no fractional part. |
| 9 | `Number.isNaN()` | Checks whether a value is `NaN` without converting it to a number. |
| 10 | `Number.isSafeInteger()` | Checks whether a value is an integer within the safe integer range. |
| 11 | `Number.parseFloat()` | Parses a string and returns a floating-point number, or `NaN` if it cannot parse a number. |
| 12 | `Number.parseInt()` | Parses a string and returns an integer, using an optional radix to specify the base. |

