//run npx tsx arrays.ts

/**at() method returns the item at the specified index.
syntax: array.at(index);
Parameter Details: index − The index of the element to return. Negative integers count back from the last item in the array.
Return Value: The element at the specified index or `undefined` if the index is out of range. */


var fruits = ["apple", "banana", "cherry"];
console.log("First fruit: " + fruits.at(0));
console.log("Last fruit: " + fruits.at(-1));
console.log("Out of range: " + fruits.at(-9));
//op: First fruit: apple
//op: Last fruit: cherry
//op: Out of range: undefined

/**concat() method returns a new array comprised of this array joined with two or more arrays.
syntax: array.concat(value1, value2, ..., valueN);
Parameter Details: valueN − Arrays and/or values to concatenate to the resulting array.
Return Value:A new array containing the elements of the original array followed by the elements of the provided arrays or values.
 */

var alpha = ["a", "b", "c"]; 
var numericValues = ["1", "2", "3"];

var alphaNumeric = alpha.concat(numericValues); 
console.log("alphaNumeric : " + alphaNumeric );

//op: alphaNumeric : a,b,c,1,2,3

/**copyWithin() method shallow copies part of an array to another location in the same array and returns it.
syntax: array.copyWithin(target, start, end);
Parameter Details: 
target − Zero-based index at which to copy the sequence to.
start − Zero-based index at which to start copying elements from.
end − Zero-based index at which to end copying elements from (not inclusive). Default is array.length.
Return Value: The modified array. */

var numbers = [1, 2, 3, 4, 5];
console.log("Original array: " + numbers);
numbers.copyWithin(0, 3);
console.log("Modified array: " + numbers);

//op: Original array: 1,2,3,4,5
//op: Modified array: 4,5,3,4,5

const values = [1, 2, 3, 4, 5];
values.copyWithin(-2, 0, 2); // [1, 2, 3, 1, 2]
console.log("Modified values array: " + values);

//op: Modified values array: 1,2,3,1,2

/**entries() method returns a new Array Iterator object that contains the key/value pairs for each index in the array.
syntax: array.entries();
Return Value: A new Array Iterator object. */

var arr = ["a", "b", "c"];
var iterator = arr.entries();
for (const entry of iterator) {
    console.log(entry);
}

/** o/p:
 * [ 0, 'a' ]
 * [ 1, 'b' ]
 * [ 2, 'c' ] */

/**every() method tests whether all elements in the array pass the test implemented by the provided function.
syntax: array.every(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to test for each element, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array every was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: true if the callback function returns a truthy value for every array element; otherwise, false. */

var numbers = [2, 4, 6, 8];
var allEven = numbers.every(function(element) {
    return element % 2 === 0;
});
console.log("All numbers are even: " + allEven);

//op: All numbers are even: true

/**fill() method fills all the elements of an array from a start index to an end index with a static value.
syntax: array.fill(value[, start[, end]]);
Parameter Details:
value − Value to fill the array with.
start − Optional. Start index, default is 0.
end − Optional. End index (not inclusive), default is array.length.
Return Value: The modified array. */

var array1= [1, 2, 3, 4, 5];
array1.fill(0, 2, 4);
console.log("Filled array: " + array1);

//op: Filled array: 1,2,0,0,5

var array2 = [1, 2, 3, 4, 5];
array2.fill(0, -2);
console.log("Filled array using a negative start index: " + array2);

//op: Filled array using a negative start index: 1,2,3,0,0

/**filter() method creates a new array with all elements that pass the test implemented by the provided function.
syntax: array.filter(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to test each element of the array, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array filter was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: A new array with the elements that pass the test. */

var numbers = [1, 2, 3, 4, 5];
var evenNumbers = numbers.filter(function(element) {
    return element % 2 === 0;
});
console.log("Filtered even numbers: " + evenNumbers);

//op: Filtered even numbers: 2,4    

/**find() method returns the value of the first element in the array that satisfies the provided testing function.
syntax: array.find(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to test each element of the array, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array find was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: The value of the first element that satisfies the testing function; otherwise, undefined. */

var numbers = [1, 2, 3, 4, 5];
var firstEven = numbers.find(function(element) {
    return element % 2 === 0;
});
console.log("First even number: " + firstEven);

//op: First even number: 2

/**findIndex() method returns the index of the first element in the array that satisfies the provided testing function.
syntax: array.findIndex(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to test each element of the array, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array findIndex was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: The index of the first element that satisfies the testing function; otherwise, -1. */

var numbers = [1, 2, 3, 4, 5];
var firstEvenIndex = numbers.findIndex(function(element) {
    return element % 2 === 0;
});
console.log("Index of first even number: " + firstEvenIndex);

//op: Index of first even number: 1

/**findLast() method returns the value of the last element in the array that satisfies the provided testing function.
syntax: array.findLast(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to test each element of the array, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array findLast was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: The value of the last element that satisfies the testing function; otherwise, undefined. */

var numbers = [1, 2, 3, 4, 5];
var lastEven = numbers.findLast(function(element) {
    return element % 2 === 0;
});
console.log("Last even number: " + lastEven);

//op: Last even number: 4   

/**findLastIndex() method returns the index of the last element in the array that satisfies the provided testing function.
syntax: array.findLastIndex(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to test each element of the array, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array findLastIndex was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: The index of the last element that satisfies the testing function; otherwise, -1. */

var numbers = [1, 2, 3, 4, 5];
var lastEvenIndex = numbers.findLastIndex(function(element) {
    return element % 2 === 0;
});
console.log("Index of last even number: " + lastEvenIndex);

//op: Index of last even number: 3  

/**flat() method creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.
syntax: array.flat([depth]);
Parameter Details:
depth − Optional. The depth level specifying how deep a nested array structure should be flattened. Defaults to 1.
Return Value: A new array with the sub-array elements concatenated into it. */

var nestedArray = [1, [2, [3, [4]]]];
var flattenedArray = nestedArray.flat(2);
//op: Flattened array: 1,2,3,[4]
console.log("Flattened array: " + flattenedArray);
var flattenedArray1 = nestedArray.flat(3);
console.log("Flattened array with depth 3: " + flattenedArray1);
//op: Flattened array with depth 3: 1,2,3,4

/**flatMap() method first maps each element using a mapping function, then flattens the result into a new array.
syntax: array.flatMap(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function that produces an element of the new Array, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array flatMap was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: A new array with each element being the result of the callback function and flattened by one level. */

var numbers = [1, 2, 3, 4];
var flatMappedArray = numbers.flatMap(function(element) {
    return [element * 2];
});
console.log("Flat mapped array: " + flatMappedArray);
//op: Flat mapped array: 2,4,6,8

/**includes() method determines whether an array contains a certain element, returning true or false as appropriate.
syntax: array.includes(searchElement[, fromIndex]);
Parameter Details:
searchElement − The element to search for.
fromIndex − Optional. The position in this array at which to begin searching for searchElement. Defaults to 0.
Return Value: true if the array contains the specified element, false otherwise. */

var numbers = [1, 2, 3, 4, 5];
var hasThree = numbers.includes(3);
console.log("Array contains 3: " + hasThree);
//op: Array contains 3: true

var hasSix = numbers.includes(6);
console.log("Array contains 6: " + hasSix);
//op: Array contains 6: false   

var hasFourFromNegativeIndex = numbers.includes(4, -2);
console.log("Array contains 4 from negative index -2: " + hasFourFromNegativeIndex);
//op: Array contains 4 from negative index -2: true

/**forEach() method executes a provided function once for each array element.
syntax: array.forEach(callback(element[, index[, array]])[, thisArg]);
Parameter Details:
callback − Function to execute for each element, taking three arguments:
  element − The current element being processed in the array.
  index − The index of the current element being processed in the array.
  array − The array forEach was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: undefined. */

var numbers = [1, 2, 3, 4, 5];
numbers.forEach(function(element, index) {
    console.log(`Element at index ${index}: ${element}`);
});
//op: Element at index 0: 1
//op: Element at index 1: 2
//op: Element at index 2: 3
//op: Element at index 3: 4
//op: Element at index 4: 5

numbers.forEach(function (element, index, array) {
    if (index === array.length - 1) {
        console.log(`${element} is the last element`);
    }
});
//op: 5 is the last element

/**indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present.
syntax: array.indexOf(searchElement[, fromIndex]);
Parameter Details:
searchElement − The element to locate in the array.
fromIndex − Optional. The index to start the search at. Defaults to 0.
Return Value: The first index of the element in the array; -1 if not found. */

var numbers = [1, 2, 3, 4, 5];
var indexThree = numbers.indexOf(3);
console.log("Index of 3: " + indexThree);
//op: Index of 3: 2

var indexSix = numbers.indexOf(6);
console.log("Index of 6: " + indexSix);
//op: Index of 6: -1

var indexFourFromNegativeIndex = numbers.indexOf(4, -2);
console.log("Index of 4 from negative index -2: " + indexFourFromNegativeIndex);
//op: Index of 4 from negative index -2: 3

/**join() method joins all elements of an array into a string.
syntax: array.join(separator);
Parameter Details:
separator − Optional. Specifies a string to separate each element. Defaults to a comma (,).
Return Value: A string with all array elements joined. */

var fruits = ["Apple", "Banana", "Cherry"];
var joinedFruits = fruits.join(", ");
console.log("Joined fruits: " + joinedFruits);
//op: Joined fruits: Apple, Banana, Cherry

var joinedFruitsWithoutSeparator = fruits.join();
console.log("Joined fruits without separator: " + joinedFruitsWithoutSeparator);
//op: Joined fruits without separator: Apple,Banana,Cherry

/**keys() method returns a new Array Iterator object that contains the keys for each index in the array.
syntax: array.keys();
Return Value: An iterator object containing the keys of the array. */

var fruits = ["Apple", "Banana", "Cherry"];
var keysIterator = fruits.keys();
for (const key of keysIterator) {
    console.log(`Key: ${key}`);
}
//op: Key: 0
//op: Key: 1
//op: Key: 2

/**lastIndexOf() method returns the last index at which a given element can be found in the array, or -1 if it is not present.
syntax: array.lastIndexOf(searchElement[, fromIndex]);
Parameter Details:
searchElement − The element to locate in the array.
fromIndex − Optional. The index to start the search at, counting backward. Defaults to array.length - 1.
Return Value: The last index of the element in the array; -1 if not found. */

var numbers = [1, 2, 3, 4, 5, 3];
var lastIndexThree = numbers.lastIndexOf(3);
console.log("Last index of 3: " + lastIndexThree);
//op: Last index of 3: 5

var lastIndexSix = numbers.lastIndexOf(6);
console.log("Last index of 6: " + lastIndexSix);
//op: Last index of 6: -1

var lastIndexThreeFromNegativeIndex = numbers.lastIndexOf(3, -2);
console.log("Last index of 3 from negative index -2: " + lastIndexThreeFromNegativeIndex);
//op: Last index of 3 from negative index -2: 2

/**map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
syntax: array.map(callback[, thisArg]);
Parameter Details:
callback − Function that produces an element of the new Array, taking three arguments:
    currentValue − The current element being processed in the array.
    index − The index of the current element being processed in the array.
    array − The array map was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: A new array with each element being the result of the callback function. */

var numbers = [1, 2, 3, 4, 5];
var squaredNumbers = numbers.map(function(num) {
    return num * num;
});
console.log("Squared numbers: " + squaredNumbers);
//op: Squared numbers: 1,4,9,16,25

var names = ["Alice", "Bob", "Charlie"];
var numberedNames = names.map(function(name, index) {
    return (index + 1) + ". " + name;
});
console.log("Numbered names: " + numberedNames);
//op: Numbered names: 1. Alice,2. Bob,3. Charlie

/**pop() method removes the last element from an array and returns that element.
syntax: array.pop();
Return Value: The removed element; undefined if the array is empty. */

var fruits = ["Apple", "Banana", "Cherry"];
var lastFruit = fruits.pop();
console.log("Removed last fruit: " + lastFruit);
//op: Removed last fruit: Cherry
console.log("Array after pop: " + fruits);
//op: Array after pop: Apple,Banana

/**push() method adds one or more elements to the end of an array and returns the new length of the array.
syntax: array.push(element1[, ...[, elementN]]);
Parameter Details:
element1, ..., elementN − The elements to add to the end of the array.
Return Value: The new length of the array. */

var fruits = ["Apple", "Banana"];
var newLength = fruits.push("Cherry");
console.log("New length after push: " + newLength);
//op: New length after push: 3
console.log("Array after push: " + fruits);
//op: Array after push: Apple,Banana,Cherry

/**reduce() method executes a reducer function on each element of the array, resulting in a single output value.
syntax: array.reduce(callback[, initialValue]);
Parameter Details:
callback − Function to execute on each element, taking four arguments:
    accumulator − The accumulator accumulates the callback's return values.
    currentValue − The current element being processed.
    index − The index of the current element.
    array − The array reduce was called upon.
initialValue − Optional. Value to use as the first argument to the first call of the callback.
Return Value: The single value that results from the reduction. */

var numbers = [1, 2, 3, 4, 5];
var sum = numbers.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);
console.log("Sum of numbers: " + sum);
//op: Sum of numbers: 15
    
/**reduceRight() method applies a function against an accumulator and each value of the array (from right-to-left) to reduce it to a single value.
syntax: array.reduceRight(callback[, initialValue]);
Parameter Details:
callback − Function to execute on each element, taking four arguments:
    accumulator − The accumulator accumulates the callback's return values.
    currentValue − The current element being processed.
    index − The index of the current element.
    array − The array reduceRight was called upon.
initialValue − Optional. Value to use as the first argument to the first call of the callback.
Return Value: The single value that results from the reduction. */

var numbers = [1, 2, 3, 4, 5];
var sumRight = numbers.reduceRight(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);
console.log("Sum of numbers (reduceRight): " + sumRight);
//op: Sum of numbers (reduceRight): 15

/**reverse() method reverses the elements of an array in place.
syntax: array.reverse();
Return Value: The reversed array. */

var fruits = ["Apple", "Banana", "Cherry"];
fruits.reverse();
console.log("Array after reverse: " + fruits);
//op: Array after reverse: Cherry,Banana,Apple

/**shift() method removes the first element from an array and returns that removed element.
syntax: array.shift();
Return Value: The removed element. */

var fruits = ["Apple", "Banana", "Cherry"];
var firstElement = fruits.shift();
console.log("Removed first element: " + firstElement);
//op: Removed first element: Apple
console.log("Array after shift: " + fruits);
//op: Array after shift: Banana,Cherry

/**slice() method returns a shallow copy of a portion of an array into a new array object.
syntax: array.slice([begin[, end]]);
Parameter Details:
begin − Zero-based index at which to begin extraction. If omitted, slice begins from index 0.
end − Zero-based index before which to end extraction. slice extracts up to but not including end. If omitted, slice extracts through the end of the array.
Return Value: A new array containing the extracted elements. */

var fruits = ["Apple", "Banana", "Cherry", "Date"];
var citrus = fruits.slice(1, 3);
console.log("Sliced array: " + citrus);
//op: Sliced array: Banana,Cherry

var outOfRangeSlice = fruits.slice(-2  , -10);
console.log("Slice with an out-of-range negative end index: " + JSON.stringify(outOfRangeSlice));
//op: Slice with an out-of-range negative end index: []
// -2 resolves to index 2; -10 clamps to index 0, so no elements are selected.

/**some() method tests whether at least one element in the array passes the test implemented by the provided function.
syntax: array.some(callback[, thisArg]);
Parameter Details:
callback − Function to test for each element, taking three arguments:
    currentValue − The current element being processed.
    index − The index of the current element.
    array − The array some was called upon.
thisArg − Optional. Value to use as this when executing callback.
Return Value: true if the callback function returns a truthy value for at least one element in the array; otherwise, false. */

var numbers = [1, 2, 3, 4, 5];
var hasEven = numbers.some(function(element) {
    return element % 2 === 0;
});
console.log("Array has even number: " + hasEven);
//op: Array has even number: true

var hasOdd = numbers.some(function(element) {
    return element % 2 !== 0;
});
console.log("Array has odd number: " + hasOdd);
//op: Array has odd number: true

/**sort() method sorts the elements of an array in place and returns the sorted array.
syntax: array.sort([compareFunction]);
Parameter Details:
compareFunction − Optional. A function that defines the sort order. If omitted, the array elements are converted to strings and sorted according to each character's Unicode code point value.
Return Value: The sorted array. */

var fruits = ["Banana", "Apple", "Cherry"];
fruits.sort();
console.log("Sorted array: " + fruits);
//op: Sorted array: Apple,Banana,Cherry

var numbers = [4, 2, 5, 1, 3];
numbers.sort(function(a, b) {
    return a - b;
});
console.log("Sorted numbers array: " + numbers);
//op: Sorted numbers array: 1,2,3,4,5

/**splice() method changes the contents of an array by removing or replacing existing elements and/or adding new elements.
syntax: array.splice(start[, deleteCount[, item1[, item2[, ...]]]]);
Parameter Details:
start − The index at which to start changing the array.
deleteCount − Optional. The number of elements to remove. If omitted, all elements from start to the end of the array are removed.
item1, item2, ... − Optional. The elements to add to the array, beginning at the start index.
Return Value: An array containing the deleted elements. */

var fruits = ["Banana", "Apple", "Cherry"];
var removed = fruits.splice(1, 1, "Mango");
console.log("Modified array: " + fruits);
//op: Modified array: Banana,Mango,Cherry
console.log("Removed elements: " + removed);
//op: Removed elements: Apple

var fruitsWithNegativeStart = ["Banana", "Apple", "Cherry"];
var removedFromEnd = fruitsWithNegativeStart.splice(-1, 1, "Mango");
console.log("Modified array using start index -1: " + fruitsWithNegativeStart);
//op: Modified array using start index -1: Banana,Apple,Mango
console.log("Removed element from the end: " + removedFromEnd);
//op: Removed element from the end: Cherry

/**toLocaleString() method returns a string representing the elements of the array. The elements are converted to strings using their toLocaleString methods.
syntax: array.toLocaleString([locales[, options]]);
Parameter Details:
locales − Optional. A string with a BCP 47 language tag, or an array of such strings.
options − Optional. An object with configuration properties for the locale-specific formatting.
Return Value: A string representing the array elements. */

var fruits = ["Banana", "Apple", "Cherry"];
var localeString = fruits.toLocaleString();
console.log("Locale string of array: " + localeString);
//op: Locale string of array: Banana,Apple,Cherry

var prices = [1234.5];
var localizedPrices = prices.toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
});
console.log("Prices formatted as US currency: " + localizedPrices);
//op: Prices formatted as US currency: $1,234.50

/**toReversed() method returns a new array with the elements in reverse order without modifying the original array.
syntax: array.toReversed();
Return Value: A new array with the elements in reverse order. */

var numbers = [1, 2, 3, 4, 5];
var reversedNumbers = numbers.toReversed();
console.log("Original array: " + numbers);
//op: Original array: 1,2,3,4,5
console.log("Reversed array: " + reversedNumbers);
//op: Reversed array: 5,4,3,2,1

/**toSorted() method returns a new array with the elements sorted in ascending order without modifying the original array.
syntax: array.toSorted([compareFunction]);
Parameter Details:
compareFunction − Optional. A function that defines the sort order. If omitted, the array elements are converted to strings and sorted according to each character's Unicode code point value.
Return Value: A new array with the elements sorted. */

var numbers = [5, 3, 1, 4, 2];
var sortedNumbers = numbers.toSorted(function(a, b) {
    return a - b;
});
console.log("Original array: " + numbers);
//op: Original array: 5,3,1,4,2
console.log("Sorted array: " + sortedNumbers);
//op: Sorted array: 1,2,3,4,5

/**toSpliced() method returns a new array with some elements removed and/or replaced without modifying the original array.
syntax: array.toSpliced(start, deleteCount[, ...items]);
Parameter Details:
start − The index at which to start changing the array.
deleteCount − The number of elements to remove.
items − Optional. The elements to add to the array.
Return Value: A new array with the specified changes. */

var fruits = ["Banana", "Apple", "Cherry"];
var splicedFruits = fruits.toSpliced(1, 1, "Mango");
console.log("Original array: " + fruits);
//op: Original array: Banana,Apple,Cherry
console.log("Spliced array: " + splicedFruits);
//op: Spliced array: Banana,Mango,Cherry

/**toString() method returns a string representing the array and its elements.
syntax: array.toString();
Return Value: A string representing the array elements. */ 

var fruits = ["Banana", "Apple", "Cherry"];
var fruitsString = fruits.toString();
console.log("Array as string: " + fruitsString);
//op: Array as string: Banana,Apple,Cherry

/**unshift() method adds one or more elements to the beginning of an array and returns the new length of the array.
syntax: array.unshift(element1, ..., elementN);
Parameter Details:
element1, ..., elementN − The elements to add to the beginning of the array.
Return Value: The new length of the array. */

var fruits = ["Banana", "Apple", "Cherry"];
var newLength = fruits.unshift("Mango");
console.log("Array after unshift: " + fruits);
//op: Array after unshift: Mango,Banana,Apple,Cherry
console.log("New length of array: " + newLength);
//op: New length of array: 4

/**values() method returns a new Array Iterator object that contains the values for each index in the array.
syntax: array.values();
Return Value: A new Array Iterator object. */

var fruits = ["Banana", "Apple", "Cherry"];
var iterators = fruits.values();
for (var value of iterators) {
    console.log("Array value: " + value);
}

/** o/p:
 * Array value: Banana
 * Array value: Apple
 * Array value: Cherry */

/**with() method returns a new array with the element at the specified index replaced by the provided value.
syntax: array.with(index, value);
Parameter Details:
index − The index of the element to replace.
value − The new value to set at the specified index.
Return Value: A new array with the specified change. */ 

var fruits = ["Banana", "Apple", "Cherry"];
var newFruits = fruits.with(1, "Mango");
console.log("Original array: " + fruits);
//op: Original array: Banana,Apple,Cherry
console.log("New array: " + newFruits);
//op: New array: Banana,Mango,Cherry

var lastFruitReplaced = fruits.with(-1, "Mango");
console.log("New array using negative index -1: " + lastFruitReplaced);
//op: New array using negative index -1: Banana,Apple,Mango

try {
    fruits.with(-4, "Mango");
} catch (error) {
    if (error instanceof RangeError) {
        console.log("Out-of-range negative index throws: " + error.name);
        //op: Out-of-range negative index throws: RangeError
    } else {
        throw error;
    }
}

/**Array.from() method creates a new array instance from an array-like or iterable object.
syntax: Array.from(arrayLike, mapFn?, thisArg?);
Parameter Details:
arrayLike − An array-like or iterable object to convert to an array.
mapFn − Optional. A map function to call on every element of the array.
thisArg − Optional. Value to use as this when executing mapFn.
Return Value: A new array instance. */ 

var str = "Hello";
var chars = Array.from(str);
console.log("Array from string: " + chars);
//op: Array from string: H,e,l,l,o

var doubledDigits = Array.from("123", function(character) {
    return Number(character) * 2;
});
console.log("Array from string using mapFn: " + doubledDigits);
//op: Array from string using mapFn: 2,4,6

/**Array.isArray() method determines whether the passed value is an array.
syntax: Array.isArray(value);
Parameter Details:
value − The value to be checked.
Return Value: true if the value is an array, otherwise false. */

console.log("Is [1, 2, 3] an array? " + Array.isArray([1, 2, 3]));
//op: Is [1, 2, 3] an array? true
console.log("Is 'Hello' an array? " + Array.isArray("Hello"));
//op: Is 'Hello' an array? false

console.log("Is {a: 1} an array? " + Array.isArray({a: 1}));
//op: Is {a: 1} an array? false
console.log("Is [] an array? " + Array.isArray([]));
//op: Is [] an array? true

/**Array.of() method creates a new array instance with a variable number of arguments.
syntax: Array.of(element0, element1, ..., elementN);
Parameter Details:
element0, element1, ..., elementN − Elements to include in the new array.
Return Value: A new array instance containing the provided elements. */ 

var numbers = Array.of(1, 2, 3);
console.log("Array created using Array.of(): " + numbers);
//op: Array created using Array.of(): 1,2,3

var mixed = Array.of<number | string | boolean>(1, "two", true);
console.log("Array with mixed types using Array.of(): " + mixed);
//op: Array with mixed types using Array.of(): 1,two,true

/**Array destructuring assigns array elements to variables by their positions. */
var coordinates = [10, 20];
var [xCoordinate, yCoordinate] = coordinates;
console.log("X coordinate: " + xCoordinate);
//op: X coordinate: 10
console.log("Y coordinate: " + yCoordinate);
//op: Y coordinate: 20










