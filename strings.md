In TypeScript, a string represents a sequence of characters. The string type is a fundamental data type in TypeScript. Strings are important to hold data that can be represented in text form. Like JavaScript, TypeScript also supports both string primitives and String objects.

The String object lets you work with a series of characters. It wraps the string primitive data type with a number of helper methods.

You can invoke methods on primitive strings because TypeScript automatically wraps the string primitive and call the methods on wrapper object. The same applies to properties also.

**Creating Strings**

Strings in TypeScript can be created as primitives from string literals or as objects using the String() constructor.


You can use the following syntax to create a String object in TypeScript −


```typescript
cost str = new String(value);
```
Here str is the newly created String object and value is a series of characters.

You can create string primitives using single quote, double quotes and backtick.

```typescript
let str1: string = 'a string primitive';
let str2: string = "another string";
let str3: string = `yet another string`;
```

The string primitives can also be created using the String() function without new keyword.

```typescript
let str: string = String(value);
```

> [!NOTE]
> `string` is a primitive, but `String` is a wrapper object. Prefer using `string` when possible.

**String Properties**

A list of String properties and their descriptions is given below:

| S.No. | Property | Description |
| --- | --- | --- |
| 1 | `String.prototype.constructor` | Refers to the `String` constructor by default. |
| 2 | `length` | Returns the number of UTF-16 code units in a string. |
| 3 | `String.prototype` | The shared prototype from which String objects inherit methods. |
| 4 | `String.length` | The number of parameters expected by the `String` constructor: `1`. |
| 5 | `String.name` | The name of the constructor function: `"String"`. |
| 6 | `string[index]` | Returns the UTF-16 code unit at a zero-based index as a string, or `undefined` if out of range. |

**String Methods**

A list of the methods available in String object along with their description is given below −

| S.No. | Method | Description |
| --- | --- | --- |
| 1 | `charAt()` | Returns the UTF-16 code unit at the specified index as a string. |
| 2 | `charCodeAt()` | Returns the numeric UTF-16 code unit at the given index. |
| 3 | `concat()` | Combines the text of two strings and returns a new string. |
| 4 | `indexOf()` | Returns the index within the calling String object of the first occurrence of the specified value, or -1 if not found. |
| 5 | `lastIndexOf()` | Returns the index within the calling String object of the last occurrence of the specified value, or -1 if not found. |
| 6 | `localeCompare()` | Returns a number indicating whether a reference string comes before or after or is the same as the given string in sort order. |
| 7 | `match()` | Used to match a regular expression against a string. |
| 8 | `replace()` | Returns a new string with matches of a string or regular expression replaced. |
| 9 | `search()` | Executes the search for a match between a regular expression and a specified string. |
| 10 | `slice()` | Extracts a section of a string and returns a new string. |
| 11 | `split()` | Splits a String object into an array of strings by separating the string into substrings. |
| 12 | `substr()` | Returns characters from a starting position for a specified length. Deprecated; prefer `slice()` or `substring()`. |
| 13 | `substring()` | Returns the characters in a string between two indexes into the string. |
| 14 | `toLocaleLowerCase()` | The characters within a string are converted to lower case while respecting the current locale. |
| 15 | `toLocaleUpperCase()` | The characters within a string are converted to upper case while respecting the current locale. |
| 16 | `toLowerCase()` | Returns the calling string value converted to lower case. |
| 17 | `toString()` | Returns a string representing the specified object. |
| 18 | `toUpperCase()` | Returns the calling string value converted to uppercase. |
| 19 | `valueOf()` | Returns the primitive value of the specified object. |
| 20 | `at()` | Returns the UTF-16 code unit at an index, accepting negative indexes from the end. |
| 21 | `codePointAt()` | Returns the Unicode code point starting at the specified UTF-16 index. |
| 22 | `endsWith()` | Checks whether the string ends with the specified text. |
| 23 | `includes()` | Checks whether the string contains the specified text. |
| 24 | `isWellFormed()` | Checks whether the string contains no unpaired UTF-16 surrogates. |
| 25 | `matchAll()` | Returns an iterator of matches, including capture groups, for a regular expression. |
| 26 | `normalize()` | Returns the string in the specified Unicode normalization form. |
| 27 | `padEnd()` | Pads the end of the string to a specified length. |
| 28 | `padStart()` | Pads the beginning of the string to a specified length. |
| 29 | `repeat()` | Returns a new string containing the specified number of copies. |
| 30 | `replaceAll()` | Returns a new string with all matches of a string or regular expression replaced. |
| 31 | `startsWith()` | Checks whether the string starts with the specified text. |
| 32 | `toWellFormed()` | Replaces unpaired UTF-16 surrogates with the Unicode replacement character. |
| 33 | `trim()` | Removes whitespace from both ends of the string. |
| 34 | `trimEnd()` | Removes whitespace from the end of the string; `trimRight()` is an alias. |
| 35 | `trimStart()` | Removes whitespace from the beginning of the string; `trimLeft()` is an alias. |
| 36 | `[Symbol.iterator]()` | Returns an iterator over the string's Unicode code points. |

**Quick Summary: Negative Indexes**

String indexes refer to UTF-16 code units. Negative values behave differently depending on the method:

| Method or property | Behavior for negative indexes | Example |
| --- | --- | --- |
| `at()` | Counts backward from the end; returns `undefined` if out of range. | `"banana".at(-1)` returns `"a"`. |
| `slice()` | Negative start and end indexes count backward from the end, clamped to `0`. The end is excluded. | `"banana".slice(0, -1)` returns `"banan"`. |
| `substr()` | A negative start counts backward from the end, clamped to `0`. A negative length returns an empty string. This method is deprecated. | `"banana".substr(-2, 2)` returns `"na"`. |
| `substring()` | Treats negative start and end indexes as `0`, then swaps them if start is greater than end. | `"banana".substring(-2, 3)` returns `"ban"`. |
| `indexOf()`, `lastIndexOf()`, `includes()`, `startsWith()` | Treat a negative search position as `0`, not as an offset from the end. | `"banana".lastIndexOf("a", -1)` returns `-1`. |
| `endsWith()` | Treats a negative end position as `0`, so only an empty prefix is considered. | `"banana".endsWith("a", -1)` returns `false`. |
| `charAt()` | A negative index is out of range and returns an empty string. | `"banana".charAt(-1)` returns `""`. |
| `charCodeAt()` | A negative index is out of range and returns `NaN`. | `"banana".charCodeAt(-1)` returns `NaN`. |
| `codePointAt()` and `string[index]` | A negative index is out of range and returns `undefined`. | `"banana".codePointAt(-1)` returns `undefined`. |



| Case | `slice()` | `substring()` |
| --- | --- | --- |
| Negative index | Counts backward from the end | Treats it as `0` |
| Start greater than end | Returns `""` | Swaps the indexes |

**Static String Methods**

Call these methods on `String`, not on a string value:

| Method | Description |
| --- | --- |
| `String.fromCharCode()` | Creates a string from UTF-16 code units. |
| `String.fromCodePoint()` | Creates a string from Unicode code points. |
| `String.raw()` | Creates a string from the raw portions of a tagged template literal. |

> [!NOTE]
> Newer methods such as `isWellFormed()` and `toWellFormed()` require a compatible runtime and TypeScript library target.
> Legacy HTML wrapper methods such as `bold()` and `link()` are deprecated; prefer DOM APIs instead.

**Examples**

Lets understand the string types with the help of some examples in TypeScript.

**Example: Creating String Primitives**

In the example below, we use single quote, double quote and backtick to create the primitive strings str1, str2 and str3 respectively.

```typescript
let str1: string = 'a string primitive';
console.log(str1);
let str2: string = "another string";
console.log(str2);
let str3: string = `yet another string`;
console.log(str3);
```

On compiling, it will generate the following JavaScript code.

```javascript
let str1 = 'a string primitive';
console.log(str1);
let str2 = "another string";
console.log(str2);
let str3 = `yet another string`;
console.log(str3);
```

The output of the above example code is as follows −


```text
a string primitive
another string
yet another string
```

**Example: Creating String Objects**

Here we create a String object using the String() constructor with new keyword.

```typescript
const email = new String('example133@gmail.com');
console.log(email);
console.log(typeof email);
```

On compiling, it will generate the following JavaScript code.

```javascript
const email = new String('example133@gmail.com');
console.log(email);
console.log(typeof email);
```
The output of the above example code is as follows −

```text
example133@gmail.com
object
```

**Example: Concatenating TypeScript strings**

To concatenate two string, we can use + operator. Here, we concatenate two strings str1 and str2 and display the result in the console.

```typescript
let str1: string = "Hello ";
let str2: string = "World!";
let str3: string = str1 + str2;
console.log(str3);
```

On compiling, it will generate the following JavaScript code.

```javascript
let str1 = "Hello ";
let str2 = "World!";
let str3 = str1 + str2;
console.log(str3);
```

The output of the above example code is as follows

```text
Hello World!
```

**Example: Accessing string elements using indexing**

In the example below, we access the string characters from the 1st and 6th indices.


```typescript
let message: string = "Hello World!";
console.log("Character at index 1 is => " + message[1]);
console.log("Character at index 6 is => " + message[6]);
```

On compiling, it will generate the following JavaScript code.

```javascript
let message = "Hello World!";
console.log("Character at index 1 is => " + message[1]);
console.log("Character at index 6 is => " + message[6]);
```

The output of the above example code is as follows −

```text
Character at index 1 is => e
Character at index 6 is => W
```

**Example: String vs. string in TypeScript**

In TypeScript, type 'String' is a wrapper object and type 'string' is a primitive type. These both types cant be assigned to each other.

In the example below, we tried to assign a string object to a variable of type string primitive.

```typescript
let str: string;
str = new String('shahid');
```

The above example code will show the following error −

```text
Type 'String' is not assignable to type 'string'.
  'string' is a primitive, but 'String' is a wrapper object. Prefer using 'string' when possible.
```

It is always advised to use string primitives.

