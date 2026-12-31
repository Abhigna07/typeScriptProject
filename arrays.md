The use of variables to store values poses the following limitations −

- Variables are scalar in nature. In other words, a variable declaration can only contain a single at a time. This means that to store n values in a program n variable declarations will be needed. Hence, the use of variables is not feasible when one needs to store a larger collection of values.

- Variables in a program are allocated memory in random order, thereby making it difficult to retrieve/read the values in the order of their declaration.

TypeScript introduces the concept of arrays to tackle the same. An array is a homogenous collection of values. To simplify, an array is a collection of values of the same data type. It is a user defined type.

**Features of an Array**

Here is a list of the features of an array −

- An array declaration allocates sequential memory blocks.

- Arrays are static. This means that an array once initialized cannot be resized.

- Each memory block represents an array element.

- Array elements are identified by a unique integer called as the subscript / index of the element.

- Like variables, arrays too, should be declared before they are used. Use the var keyword to declare an array.

- Array initialization refers to populating the array elements.

- Array element values can be updated or modified but cannot be deleted.

**Declaring and Initializing Arrays**

To declare an initialize an array in Typescript use the following syntax −

**Syntax**

```typescript
var array_name[:datatype];        //declaration 
array_name = [val1,val2,valn..]   //initialization
```

An array declaration without the data type is deemed to be of the type any. The type of such an array is inferred from the data type of the arrays first element during initialization.

For example, a declaration like − var numlist:number[] = [2,4,6,8] will create an array as given below −

![alt text](image-7.png)

The array pointer refers to the first element by default.

Arrays may be declared and initialized in a single statement. The syntax for the same is −

```typescript
var array_name[:data type] = [val1,val2valn]
```

Note − The pair of [] is called the dimension of the array.

**Difference Between `number[]` and `Array<number>`**

`number[]` and `Array<number>` describe the same array type. They differ only in syntax: `number[]` is the shorthand or array type syntax, while `Array<number>` is the generic syntax.

```typescript
var arr_num:number[] = [1, 2, 3];
var arr_num_generic:Array<number> = [1, 2, 3];
```

Both declarations create arrays containing primitive `number` values. The generic syntax is useful when a type becomes more complex or when consistency with other generic types is preferred.

| Declaration | Meaning | Example |
| --- | --- | --- |
| `number[]` | Array of primitive number values | `var arr:number[] = [10, 20, 30];` |
| `Array<number>` | Generic array of primitive number values | `var arr:Array<number> = [10, 20, 30];` |
| `Number[]` or `Array<Number>` | Array of Number object wrappers | Avoid in most TypeScript code |

Use the lowercase `number` type because it represents primitive numeric values. `Number` is the interface for JavaScript's `Number` object wrapper and is not the same as the primitive `number` type.

```typescript
var values:number[] = [1, 2, 3]; // Recommended
var boxedValues:Array<Number> = [1, 2, 3]; // Technically possible, but not recommended
```

Avoid assigning primitive values to `Array<Number>` if the intent is ordinary numeric data. In application code, prefer `number[]` or `Array<number>` consistently.

**Accessing Array Elements**

The array name followed by the subscript is used refer to an array element. Its syntax is as follows −

```typescript
array_name[subscript] = value
```

**Example: Simple Array**

```typescript
var alphas:string[]; 
alphas = ["1","2","3","4"] 
console.log(alphas[0]); 
console.log(alphas[1]);
```

On compiling, it will generate following JavaScript code −

```javascript
var alphas;
alphas = ["1", "2", "3", "4"];
console.log(alphas[0]);
console.log(alphas[1]);
```

The output of the above code is as follows −

```text
1 
2 
```

**Example: Single statement declaration and initialization**

```typescript
var nums:number[] = [1,2,3,3] 
console.log(nums[0]); 
console.log(nums[1]); 
console.log(nums[2]); 
console.log(nums[3]);
```

On compiling, it will generate following JavaScript code −

```javascript
var nums = [1, 2, 3, 3];
console.log(nums[0]);
console.log(nums[1]);
console.log(nums[2]);
console.log(nums[3]);
```

Its output is as follows −

```text
1 
2 
3 
3 
```
**Array Object**

An array can also be created using the Array object. The Array constructor can be passed.

- A numeric value that represents the size of the array or

- A list of comma separated values.

The following example shows how to create an array using this method.

**Example**

```typescript
var arr_names:number[] = new Array(4)  

for(var i = 0;i<arr_names.length;i++) { 
   arr_names[i] = i * 2 
   console.log(arr_names[i]) 
}
```

On compiling, it will generate following JavaScript code.

```javascript
var arr_names = new Array(4);

for (var i = 0; i < arr_names.length; i++) {
   arr_names[i] = i * 2;
   console.log(arr_names[i]);
}
```

Its output is as follows −

```text
0 
2 
4 
6 
```

Example: Array Constructor accepts comma separated values

```typescript
var names:string[] = new Array("Mary","Tom","Jack","Jill") 

for(var i = 0;i<names.length;i++) { 
   console.log(names[i]) 
}
```

On compiling, it will generate following JavaScript code −

```javascript
var names = new Array("Mary", "Tom", "Jack", "Jill");
for (var i = 0; i < names.length; i++) {
   console.log(names[i]);
}
```
Its output is as follows −

```text
Mary 
Tom 
Jack 
Jill
```

**Array Methods**

| S.No. | Method | Description |
| ---: | --- | --- |
| 1 | `at()` | Returns the element at the specified index (negative indices count from the end), or `undefined` if the index is out of range. |
| 2 | `concat()` | Returns a new array comprised of this array joined with other array(s) and/or value(s). |
| 3 | `copyWithin()` | Copies part of an array to another position in the same array without changing its length. Negative `target`, `start`, and `end` indices count backward from the end (`-1` is the last index). If an index is still below `0`, it is treated as `0`; if it is greater than the array's length, it is treated as the array's length. |
| 4 | `entries()` | Returns a new array iterator containing key/value pairs for each array index. |
| 5 | `every()` | Returns true if every element in this array satisfies the provided testing function. |
| 6 | `fill()` | Fills all or part of the array with a static value and modifies the original array. Negative `start` and `end` indices count backward from the end (`-1` is the last element); indices below `-length` are treated as `0`, and indices greater than `length` as `length`. The `end` index is exclusive. |
| 7 | `filter()` | Creates a new array with all of the elements of this array for which the provided filtering function returns true. |
| 8 | `find()` | Returns the first element that satisfies the provided testing function, or `undefined` if none is found. |
| 9 | `findIndex()` | Returns the index of the first element that satisfies the provided testing function, or -1 if none is found. |
| 10 | `findLast()` | Returns the last element that satisfies the provided testing function, or `undefined` if none is found. |
| 11 | `findLastIndex()` | Returns the index of the last element that satisfies the provided testing function, or -1 if none is found. |
| 12 | `flat()` | Creates a new array by flattening nested arrays up to the specified depth. |
| 13 | `flatMap()` | Maps each element with a function and then flattens the result by one level. |
| 14 | `forEach()` | Calls a function for each element in the array. |
| 15 | `includes()` | Returns true if the array contains the specified value. Its optional `fromIndex` sets where the search starts; a negative `fromIndex` counts backward from the end (`-1` starts at the last element), and values less than `-length` start the search at index `0`. |
| 16 | `indexOf()` | Returns the first index of the specified value, or `-1` if it is not found. The optional `fromIndex` sets where the forward search starts; a negative value counts backward from the end (`-1` starts at the last element), and values less than `-length` start at index `0`. A `fromIndex` greater than or equal to the array length returns `-1`. |
| 17 | `join()` | Joins all elements of an array into a string. |
| 18 | `keys()` | Returns a new array iterator containing the keys for each array index. |
| 19 | `lastIndexOf()` | Searches backward and returns the last index of the specified value, or `-1` if it is not found. The optional `fromIndex` sets where the search starts; a negative value counts backward from the end (`-1` starts at the last element), and values less than `-length` start at index `0`. Values greater than or equal to the array length start at the last element. |
| 20 | `map()` | Creates a new array with the results of calling a provided function on every element in this array. |
| 21 | `pop()` | Removes the last element from an array and returns that element. |
| 22 | `push()` | Adds one or more elements to the end of an array and returns the new length of the array. |
| 23 | `reduce()` | Applies a function simultaneously against two values of the array (from left to right) to reduce it to a single value. |
| 24 | `reduceRight()` | Applies a function simultaneously against two values of the array (from right to left) to reduce it to a single value. |
| 25 | `reverse()` | Reverses the order of the elements of an array: the first becomes the last, and the last becomes the first. |
| 26 | `shift()` | Removes the first element from an array and returns that element. |
| 27 | `slice()` | Extracts a section of an array and returns a new array without changing the original. Negative `start` and `end` indices count backward from the end (`-1` is the last element); indices below `-length` are treated as `0`, and indices greater than `length` as `length`. The `end` index is exclusive. |
| 28 | `some()` | Returns true if at least one element in this array satisfies the provided testing function. |
| 29 | `sort()` | Sorts the elements of an array in place. |
| 30 | `splice()` | Adds and/or removes elements in place, modifying the original array. A negative `start` counts backward from the end (`-1` targets the last element); values less than `-length` are treated as `0`, and values greater than `length` as `length`. A negative `deleteCount` is treated as `0`. |
| 31 | `toLocaleString()` | Returns a locale-sensitive string representing the array and its elements. |
| 32 | `toReversed()` | Returns a copy of the array with the elements in reverse order. |
| 33 | `toSorted()` | Returns a sorted copy of the array. |
| 34 | `toSpliced()` | Returns a copy of the array with elements added or removed at specified positions. |
| 35 | `toString()` | Returns a string representing the array and its elements. |
| 36 | `unshift()` | Adds one or more elements to the front of an array and returns the new length of the array. |
| 37 | `values()` | Returns a new array iterator containing the values for each array index. |
| 38 | `with()` | Returns a copy of the array with the element at an index replaced by a new value, leaving the original unchanged. A negative index counts backward from the end (`-1` is the last element); if the index is out of range, a `RangeError` is thrown. |

**Static Array Methods**

| S.No. | Method | Description |
| ---: | --- | --- |
| 1 | `Array.from()` | Creates an array from an iterable or array-like object. |
| 2 | `Array.isArray()` | Returns true if the provided value is an array. |
| 3 | `Array.of()` | Creates an array from a variable number of arguments. |

**Array Destructuring**

Refers to breaking up the structure of an entity. TypeScript supports destructuring when used in the context of an array.

**Example**

```typescript
var arr:number[] = [12,13] 
var[x,y] = arr 
console.log(x) 
console.log(y)
```

On compiling, it will generate following JavaScript code.

```javascript
var arr = [12, 13];
var x = arr[0], y = arr[1];
console.log(x);
console.log(y);
```

Its output is as follows −

```text
12
13
```
**Array Traversal using forin loop**

One can use the forin loop to traverse through an array.

```typescript
var j:any; 
var nums:number[] = [1001,1002,1003,1004] 

for(j in nums) { 
   console.log(nums[j]) 
} 
```

The loop performs an index based array traversal.

On compiling, it will generate following JavaScript code.

```javascript
var j;
var nums = [1001, 1002, 1003, 1004];

for (j in nums) {
   console.log(nums[j]);
}
```

The output of the above code is given below −

```text
1001 
1002 
1003 
1004
```
**Arrays in TypeScript**

TypeScript supports the following concepts in arrays −

| S.No. | Concept | Description |
| ---: | --- | --- |
| 1 | Multi-dimensional arrays | TypeScript supports multidimensional arrays. The simplest form of the multidimensional array is the two-dimensional array. |
| 2 | Passing arrays to functions | You can pass to the function a pointer to an array by specifying the array's name without an index. |
| 3 | Return array from functions | Allows a function to return an array. |


**Multidimensional Arrays**

An array element can reference another array for its value. Such arrays are called as multidimensional arrays. TypeScript supports the concept of multi-dimensional arrays. The simplest form of a multi-dimensional array is a two-dimensional array.

**Declaring a Two-Dimensional array**

```typescript
var arr_name:datatype[][]=[ [val1,val2,val3],[v1,v2,v3] ]
```

**Accessing a Two-Dimensional array element**

```typescript
var arr_name:datatype[initial_array_index][referenced_array_index] = [ [val1,val2,val3],
   [v1,v2,v3] ]
```

The following example better explains this concept.

**Example**

```typescript
var multi:number[][] = [[1,2,3],[23,24,25]]  
console.log(multi[0][0]) 
console.log(multi[0][1]) 
console.log(multi[0][2]) 
console.log(multi[1][0]) 
console.log(multi[1][1]) 
console.log(multi[1][2])
```

The above example initially declares an array with 2 elements. Each of these elements refer to another array having 3 elements. The pictorial representation of the above array is given below.

![alt text](image-8.png)

While referring to an array element here, the subscript of the initial array element must be followed by the subscript of the referenced array element. This is illustrated in the code.

On compiling, it will generate following JavaScript code.

```javascript
var multi = [[1, 2, 3], [23, 24, 25]];
console.log(multi[0][0]);
console.log(multi[0][1]);
console.log(multi[0][2]);
console.log(multi[1][0]);
console.log(multi[1][1]);
console.log(multi[1][2]);
```

The output of the above code is as follows −

```text
1 
2 
3 
23 
24 
25
```
**Passing Arrays to Functions**

You can pass to the function a pointer to an array by specifying the array's name without an index.

**Example**

```typescript
var names:string[] = new Array("Mary","Tom","Jack","Jill")  

function disp(arr_names:string[]) {
   for(var i = 0;i<arr_names.length;i++) { 
      console.log(names[i]) 
   }  
}  
disp(names)
```

On compiling, it will generate following JavaScript code −

```javascript
//Generated by typescript 1.8.10
var names = new Array("Mary", "Tom", "Jack", "Jill");
function disp(arr_names) {
   for (var i = 0; i < arr_names.length; i++) {
      console.log(names[i]);
   }
}
disp(names);
```

Its output is as follows −

```text
Mary 
Tom 
Jack 
Jill
```
**Function Returning an Array**

Allows a function to return an array.

**Example**

```typescript
function disp():string[] { 
   return new Array("Mary","Tom","Jack","Jill") 
} 
 
var nums:string[] = disp() 
for(var i in nums) { 
   console.log(nums[i]) 
}
```
On compiling, it will generate following JavaScript code −

```javascript
//Generated by typescript 1.8.10 
function disp() { 
   return new Array("Mary", "Tom", "Jack", "Jill"); 
} 
var nums = disp(); 
for (var i in nums) { 
   console.log(nums[i]); 
}
```

Its output is as follows −

```text
Mary 
Tom 
Jack 
Jill
```
