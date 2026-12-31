//run npx tsx strings.ts
//index − An integer between 0 and 1 less than the length of the string.
var strObj = new String("This is string"); 
console.log("strObj.charAt(0) is:" + strObj.charAt(0)); // Output: strObj.charAt(0) is:T
console.log("strObj.charAt(1) is:" + strObj.charAt(1)); // Output: strObj.charAt(1) is:h
console.log("strObj.charAt(2) is:" + strObj.charAt(2)); // Output: strObj.charAt(2) is:i
console.log("strObj.charAt(3) is:" + strObj.charAt(3)); // Output: strObj.charAt(3) is:s
console.log("strObj.charAt(4) is:" + strObj.charAt(4)); // Output: "strObj.charAt(4) is: "
console.log("strObj.charAt(5) is:" + strObj.charAt(5)); // Output: strObj.charAt(5) is:i

//op:
//strObj.charAt(0) is:T
//strObj.charAt(1) is:h
//strObj.charAt(2) is:i
//strObj.charAt(3) is:s
//strObj.charAt(4) is: 
//strObj.charAt(5) is:i

var strLit = "This";
console.log("strLit.charAt(0) is:" + strLit.charAt(0)); // Output: strLit.charAt(0) is:T
console.log("strLit.charAt(1) is:" + strLit.charAt(1)); // Output: strLit.charAt(1) is:h
console.log("strLit.charAt(2) is:" + strLit.charAt(2)); // Output: strLit.charAt(2) is:i
console.log("strLit.charAt(3) is:" + strLit.charAt(3)); // Output: strLit.charAt(3) is:s
//op:
//strLit.charAt(0) is:T
//strLit.charAt(1) is:h
//strLit.charAt(2) is:i
//strLit.charAt(3) is:s


/*This method returns a number indicating the Unicode value of the character at the given index. Unicode code points range from 0 to 1,114,111. The first 128 Unicode code points are a direct match of the ASCII character encoding. charCodeAt()always returns a value that is less than 65,536.
index − An integer between 0 and 1 less than the length of the string; if unspecified, defaults to 0.*/


var str = new String("This is string"); 
console.log("str.charAt(0) is:" + str.charCodeAt(0)); // Output: str.charAt(0) is:84
console.log("str.charAt(1) is:" + str.charCodeAt(1)); // Output: str.charAt(1) is:104
console.log("str.charAt(2) is:" + str.charCodeAt(2)); // Output: str.charAt(2) is:105
console.log("str.charAt(3) is:" + str.charCodeAt(3)); // Output: str.charAt(3) is:115
console.log("str.charAt(4) is:" + str.charCodeAt(4)); // Output: str.charAt(4) is:32
console.log("str.charAt(5) is:" + str.charCodeAt(5)); // Output: str.charAt(5) is:105

//op:
//str.charAt(0) is:84
//str.charAt(1) is:104
//str.charAt(2) is:105
//str.charAt(3) is:115
//str.charAt(4) is:32
//str.charAt(5) is:105

var strLit2 = "This";
console.log("strLit2.charCodeAt(0) is:" + strLit2.charCodeAt(0)); // Output: strLit2.charCodeAt(0) is:84
console.log("strLit2.charCodeAt(1) is:" + strLit2.charCodeAt(1)); // Output: strLit2.charCodeAt(1) is:104
console.log("strLit2.charCodeAt(2) is:" + strLit2.charCodeAt(2)); // Output: strLit2.charCodeAt(2) is:105
console.log("strLit2.charCodeAt(3) is:" + strLit2.charCodeAt(3)); // Output: strLit2.charCodeAt(3) is:115
//op:
//strLit2.charCodeAt(0) is:84
//strLit2.charCodeAt(1) is:104
//strLit2.charCodeAt(2) is:105
//strLit2.charCodeAt(3) is:115


/**
 * This method adds two or more strings and returns a new single string.
 * syntax : string.concat(string2, string3[, ..., stringN]);
 * arg details: string2...stringN − These are the strings to be concatenated.
 * return value : Returns a single concatenated string.
 */
var str1 = new String( "This is string one" ); 
var str2 = new String( "This is string two" ); 
var str3 = new String(" ");
var str4 = str1.concat(str3.toString(), str2.toString());
console.log("str1 + str3 +str2 : "+str4) // Output: str1 + str3 +str2 : This is string one This is string two
//op:
//str1 + str3 +str2 : This is string one This is string two

var strlit1 = "This is string literal one"; 
var strlit2 = "This is string literal two"; 
var strlit3 = " ";
var strlit4 = strlit1.concat(strlit3, strlit2);
console.log("strlit1 + strlit3 + strlit2 : "+strlit4) // Output: strlit1 + strlit3 + strlit2 : This is string literal one This is string literal two
//op:
//strlit1 + strlit3 + strlit2 : This is string literal one This is string literal two

/**This method returns the index within the calling String object of the first occurrence of the specified value, starting the search at fromIndex or -1 if the value is not found.
 * syntax : string.indexOf(searchValue, fromIndex);
 * arg details: searchValue − The string value to search for.
 *              fromIndex − The index to start the search at. Defaults to 0.
 * return value : Returns the index of the first occurrence of the specified value, or -1 if not found.
 */

var str1 = new String( "This is string one string" ); 
 
var index = str1.indexOf( "string", 9 ); 
console.log("indexOf found String :" + index ); // Output: indexOf found String :19

var index = str1.indexOf( "one" ); 
console.log("indexOf found String :" + index ); // Output: indexOf found String :15

/* op:
indexOf found String :19
indexOf found String :15
*/

var strltrl = "This is string literal one string"; 

var index = strltrl.indexOf( "string", 9 ); 
console.log("indexOf found String :" + index ); // Output: indexOf found String :27

var index = strltrl.indexOf( "one" ); 
console.log("indexOf found String :" + index ); // Output: indexOf found String :23

/*
op:
indexOf found String :27
indexOf found String :23
*/

/** This method returns the index within the calling String object of the last occurrence of the specified value, starting the search at fromIndex or -1 if the value is not found.
 * syntax : string.lastIndexOf(searchValue, fromIndex);
 * arg details: searchValue − The string value to search for.
 *              fromIndex − The index to start the search at. Defaults to the end of the string.
 * return value : Returns the index of the last occurrence of the specified value, or -1 if not found.
 */
var str1 = new String( "This is string one string and two string one" ); 

var lastIndex = str1.lastIndexOf( "string",33); 
/*
The "string" occurrences start at indexes 8, 19, and 34. With lastIndexOf("string", 33), the search considers matches starting at or before index 33. The match at 34 is excluded, so the last eligible match is at 19
*/
console.log("lastIndexOf found String :" + lastIndex ); // Output: lastIndexOf found String :19

var lastIndex = str1.lastIndexOf( "one" ); 
console.log("lastIndexOf found String :" + lastIndex ); // Output: lastIndexOf found String :41

/*
op:
lastIndexOf found String :19
lastIndexOf found String :41
*/

var strliteral: string =  "This is string one string and two string one"; 

var lastIndexOfstr = strliteral.lastIndexOf( "string",33); 
/*
The "string" occurrences start at indexes 8, 19, and 34. With lastIndexOf("string", 33), the search considers matches starting at or before index 33. The match at 34 is excluded, so the last eligible match is at 19
*/
console.log("lastIndexOf found String :" + lastIndexOfstr ); // Output: lastIndexOf found String :19

var lastIndexofOne = strliteral.lastIndexOf( "one" ); 
console.log("lastIndexOf found String :" + lastIndexofOne ); // Output: lastIndexOf found String :41

/*
lastIndexOf found String :19
lastIndexOf found String :41
*/

/**
 * This method returns a number indicating whether a reference string comes before or after or is the same as the given string in sorted order.

 * syntax : string.localeCompare(compareString);
 * arg details: compareString − The string against which the reference string is compared.
 * return value : Returns a number indicating whether the reference string comes before, after, or is the same as the compareString in sorted order.
 *               A negative number if the reference string is before compareString.
 *               A positive number if the reference string is after compareString.
 *               0 if they are equivalent.
 */

var str1 = new String( "This is beautiful string" );
  
var index = str1.localeCompare( "This is beautiful string");  

console.log("localeCompare first :" + index ); // Output: localeCompare first :0

// op: localeCompare first :0

var index2 = str1.localeCompare( "This is another string");  
console.log("localeCompare second :" + index2 ); // Output: localeCompare second :1

// op: localeCompare second :1

var index3 = str1.localeCompare( "This is yet another string");  
console.log("localeCompare third :" + index3 ); // Output: localeCompare third :-1

// op: localeCompare third :-1

var strliteral1 =  "This is beautiful string";
  
var index = strliteral1.localeCompare( "This is beautiful string");  

console.log("localeCompare first :" + index ); // Output: localeCompare first :0

// op: localeCompare first :0

var index2 = strliteral1.localeCompare( "This is another string");  
console.log("localeCompare second :" + index2 ); // Output: localeCompare second :1

// op: localeCompare second :1

var index3 = strliteral1.localeCompare( "This is yet another string");  
console.log("localeCompare third :" + index3 ); // Output: localeCompare third :-1

// op: localeCompare third :-1

/**
 * match() searches a string using a regular expression.
 * With the g flag it returns all matches; if none are found, it returns null.
 */
const orderMessage = "Order 123 has 2 items";
const orderNumbers = orderMessage.match(/\d+/g);
console.log("Numbers in order message:", orderNumbers); // Output: Numbers in order message: [ '123', '2' ]

const missingMatch = orderMessage.match(/delivered/i);
console.log("Delivery status match:", missingMatch); // Output: Delivery status match: null

// Output:
// Numbers in order message: [ '123', '2' ]
// Delivery status match: null

const orderMessageObj = new String("Order 123 has 2 items");

const orderNumbersObj = orderMessageObj.match(/\d+/g);
console.log("Numbers in order message object:", orderNumbersObj); // Output: Numbers in order message object: [ '123', '2' ]

const missingMatchObj = orderMessageObj.match(/delivered/i);
console.log("Delivery status match object:", missingMatchObj); // Output: Delivery status match object: null

// Output:
// Numbers in order message object: [ '123', '2' ]
// Delivery status match object: null

/**This method finds a match between a regular expression and a string, and replaces the matched substring with a new substring.

The replacement string can include the following special replacement patterns −
  $&  Inserts the matched substring.
  $`  Inserts the portion of the string that precedes the matched substring.
  $'  Inserts the portion of the string that follows the matched substring.
  $n  Where n is a positive integer, inserts the nth parenthesized submatch string, provided the first argument was a RegExp object.
  $$  Inserts a "$".
  syntax: str.replace(regexp|substr, newSubstr|function)
  arguments: 
    - regexp|substr: The pattern to search for, either a regular expression or a substring.
    - newSubstr|function: The replacement string or a function to generate the replacement string.
    returns: The new string with the replacements applied.
 */

var re = /apples/gi; 
var strFinal = "Apples are round, and apples are juicy.";
var newstr = strFinal.replace(re, "oranges"); 
console.log(newstr); // Output: oranges are round, and oranges are juicy.

//op: oranges are round, and oranges are juicy.

var replace = /apples/gi; 
var finalStr = new String("Apples are round, and apples are juicy.");
var finalNewStr = finalStr.replace(replace, "oranges"); 
console.log(finalNewStr); // Output: oranges are round, and oranges are juicy.

//op: oranges are round, and oranges are juicy.

var reStr = /(\w+)\s(\w+)/; 
var strMod = "zara ali"; 
var newstrfin = strMod.replace(reStr, "$2, $1"); 
console.log(newstrfin); // Output: ali, zara

//op: ali, zara

// $& inserts the matched text.
console.log("Order 123".replace(/\d+/, "[$&]")); // Output: Order [123]
// Output: Order [123]

// $` inserts the text before the match into the replacement.
console.log("sunrise".replace("rise", "[$`]")); // Output: sun[sun]
// Output: sun[sun]

// $' inserts the text after the match into the replacement.
console.log("sunrise".replace("sun", "[$']")); // Output: [rise]rise
// Output: [rise]rise

// $$ inserts a literal dollar sign.
console.log("Price: 10".replace("10", "$$10")); // Output: Price: $10
// Output: Price: $10

// A replacement function can calculate the new text.
console.log("hello world".replace(/world/, (match) => match.toUpperCase())); // Output: hello WORLD
// Output: hello WORLD

/**This method executes the search for a match between a regular expression and this String object.
 * syntax :
 *   str.search(regexp)
 * arguments:
 *   - regexp: The regular expression to search for.If a non-RegExp object obj is passed, it is implicitly converted to a RegExp by using new RegExp(obj).
 * returns: The index of the first match, or -1 if no match is found.
 */
var searchStr = "Hello world";
var searchResult = searchStr.search(/world/);
console.log(searchResult); // Output: 6

// Output: 6

/**This method extracts a section of a string and returns a new string.
syntax:
 *   str.slice(beginIndex[, endIndex])
 * arguments:
 *   - beginIndex: The zero-based index at which to begin extraction.
 *   - endIndex: Optional. The zero-based index before which to end extraction. If omitted, extracts to the end of the string.
 * returns: If successful, slice returns a new string containing the extracted section. Otherwise, it returns an empty string.
 */
var sliceStr = "Hello world";
var slicedResult = sliceStr.slice(0, 5);
console.log(slicedResult); // Output: Hello

// Output: Hello

// A negative end index counts back from the end of the string.
// -6 means index 5(11 + (-6) = 5), so the end index is before the start index 6.
console.log("Empty slice:", JSON.stringify(sliceStr.slice(6, -6)));//sliceStr.slice(6, -6) // same as sliceStr.slice(6, 5). The start index (6) is after the end index (5). slice() doesn’t go backward, so it returns an empty string. | Output: Empty slice: ""
// Output: Empty slice: ""

// -6 means index 5(11 + (-6) = 5); slice includes index 0 and excludes index 5.
console.log("Negative end index:", sliceStr.slice(0, -6)); // Output: Negative end index: Hello
// Output: Negative end index: Hello

/**This method splits a String object into an array of strings by separating the string into substrings.
 * syntax:
 *   str.split([separator[, limit]])
 * arguments:
 *   - separator: Optional. Specifies the character, or the regular expression, to use for splitting the string. If omitted, the entire string is returned as a single element array.
 *   - limit: Optional. An integer that specifies the maximum number of splits. The split method still splits on every match of the separator, but it truncates the returned array to at most limit elements.
 * returns: An array of strings split at each point where the separator occurs in the given string.
 */

var strSplit = "Apples are round, and apples are juicy."; 
var splitted = strSplit.split(" ", 3); 
console.log(splitted) // Output: [ 'Apples', 'are', 'round,' ]

// Output: [ 'Apples', 'are', 'round,' ]

/**This method returns the characters in a string beginning at the specified location through the specified number of characters.
syntax:
 *   str.substr(start[, length])
 * arguments:
 *   - start: The index at which to begin extraction.
 *   - length: Optional. The number of characters to extract. If omitted, extracts to the end of the string.
 * returns: A new string containing the extracted characters.
 */

var strSub = "Apples are round, and apples are juicy."; 

// Index:character ([space] represents a space)
// 0:A  1:p  2:p  3:l  4:e  5:s  6:[space]  7:a  8:r  9:e
// 10:[space]  11:r  12:o  13:u  14:n  15:d  16:,  17:[space]  18:a  19:n
// 20:d  21:[space]  22:a  23:p  24:p  25:l  26:e  27:s  28:[space]  29:a
// 30:r  31:e  32:[space]  33:j  34:u  35:i  36:c  37:y  38:.

const lengthOfStrSub = strSub.length;
console.log("Length of strSub:", lengthOfStrSub); // 39 | Output: Length of strSub: 39

// Start at index 1 and take 2 characters: "pp".
console.log("(1,2): "    + strSub.substr(1,2)); // Output: (1,2): pp

// Start 2 characters from the end: 39 - 2 = 37. Take 2 characters: "y.".
console.log("(-2,2): "   + strSub.substr(-2,2)); // Output: (-2,2): y.

// Start at index 1; without a length, take everything through the end.
console.log("(1): "      + strSub.substr(1)); // Output: (1): pples are round, and apples are juicy.

// Start 20 characters from the end: 39 - 20 = 19. Take 2 characters: "nd".
console.log("(-20, 2): " + strSub.substr(-20,2)); // Output: (-20, 2): nd

// Start at index 20 and take 2 characters: "d" followed by a space.
console.log("(20, 2): "  + strSub.substr(20,2)); // Output: "(20, 2): d "

// Output: (1,2): pp
// Output: (-2,2): y.
// Output: (1): pples are round, and apples are juicy.
// Output: (-20, 2): nd
// Output: (20, 2): d (followed by a space)

/**This method returns a subset of a String object.
 * syntax:
 *   str.substring(start[, end])
 * arguments:
 *   - start: The index at which to begin extraction.
 *   - end: Optional. The index at which to end extraction. If omitted, extracts to the end of the string.
 * returns: A new string containing the extracted characters.
 */
var strSubstring = "Apples are round, and apples are juicy."; 

// Index:character ([space] represents a space)
// 0:A  1:p  2:p  3:l  4:e  5:s  6:[space]  7:a  8:r  9:e
// 10:[space]  11:r  12:o  13:u  14:n  15:d  16:,  17:[space]  18:a  19:n
// 20:d  21:[space]  22:a  23:p  24:p  25:l  26:e  27:s  28:[space]  29:a
// 30:r  31:e  32:[space]  33:j  34:u  35:i  36:c  37:y  38:.

const lengthOfStrSubstring = strSubstring.length;
console.log("Length of strSubstring:", lengthOfStrSubstring); // 39 | Output: Length of strSubstring: 39

// Start at index 1 and go up to, but not including, index 3: "pp".
console.log("(1,3): " + strSubstring.substring(1,3)); // Output: (1,3): pp

// Start at index 1 and go to the end of the string.
console.log("(1): " + strSubstring.substring(1)); // Output: (1): pples are round, and apples are juicy.

// Start at index 20 and go up to, but not including, index 22: "d ".
console.log("(20,22): " + strSubstring.substring(20,22)); // Output: "(20,22): d "

// Output: (1,3): pp
// Output: (1): pples are round, and apples are juicy.
// Output: (20,22): d 

/** Converts a string to lowercase using locale-specific rules.
 * syntax: string.toLocaleLowerCase([locales])
 * arguments:
 *   - locales: Optional locale identifier or array of identifiers. Defaults to the runtime's locale.
 * returns: A new string converted to lowercase according to the specified locale.
 */
var strLocaleLowerCase = "Apples are round, and apples are juicy.";
console.log("Locale lower case:", strLocaleLowerCase.toLocaleLowerCase()); // Output: Locale lower case: apples are round, and apples are juicy.

// Output: Locale lower case: apples are round, and apples are juicy.

console.log("English lowercase:", "I".toLocaleLowerCase("en")); // Output: English lowercase: i
console.log("Turkish lowercase:", "I".toLocaleLowerCase("tr")); // Output: Turkish lowercase: ı

// Output: English lowercase: i
// Output: Turkish lowercase: ı

/** Converts a string to uppercase using locale-specific rules.
 * syntax: string.toLocaleUpperCase([locales])
 * arguments:
 *   - locales: Optional locale identifier or array of identifiers. Defaults to the runtime's locale.
 * returns: A new string converted to uppercase according to the specified locale.
 */
var strLocaleUpperCase = "Apples are round, and apples are juicy.";
console.log("Locale upper case:", strLocaleUpperCase.toLocaleUpperCase()); // Output: Locale upper case: APPLES ARE ROUND, AND APPLES ARE JUICY.

// Output: Locale upper case: APPLES ARE ROUND, AND APPLES ARE JUICY.

console.log("English uppercase:", "i".toLocaleUpperCase("en")); // Output: English uppercase: I
console.log("Turkish uppercase:", "i".toLocaleUpperCase("tr")); // Output: Turkish uppercase: İ

// Output: English uppercase: I
// Output: Turkish uppercase: İ

/**This method returns the calling string value converted to lowercase.
 * syntax: string.toLowerCase()
 * returns: A new string with all the characters converted to lowercase.
 */

var strRaw = "Apples are round, and Apples are Juicy."; 
console.log(strRaw.toLowerCase( )); // Output: apples are round, and apples are juicy.

// Output: apples are round, and apples are juicy.

/**This method returns a string representing the specified object.
 * syntax: string.toString()
 * returns: A string representing the specified object.
 */

var strD:string = "Apples are round, and Apples are Juicy."; 
console.log(strD.toString( )); // Output: Apples are round, and Apples are Juicy.

// Output: Apples are round, and Apples are Juicy.

/**
 * at() returns the UTF-16 code unit at an index, or undefined if out of range.
 * A negative index counts backward from the end of the string.
 */
const productCode = "ABC123";
console.log("First character:", productCode.at(0)); // Output: First character: A
console.log("Last character:", productCode.at(-1)); // Output: Last character: 3
console.log("Out-of-range character:", productCode.at(10)); // Output: Out-of-range character: undefined

// Output: First character: A
// Output: Last character: 3
// Output: Out-of-range character: undefined

// A legacy system might return a String wrapper instead of a string primitive.
const legacyOrderId = new String("ORD-123");
const orderId: string = legacyOrderId.toString();
console.log("Order ID:", orderId); // Output: Order ID: ORD-123
console.log("Order ID type:", typeof orderId); // Output: Order ID type: string

// Output: Order ID: ORD-123
// Output: Order ID type: string

/**This method returns the calling string value converted to uppercase.
 * syntax: string.toUpperCase()
 * returns: A new string with all the characters converted to uppercase.
 */

var strUpper = "Apples are round, and Apples are Juicy.";
console.log(strUpper.toUpperCase()); // Output: APPLES ARE ROUND, AND APPLES ARE JUICY.

// Output: APPLES ARE ROUND, AND APPLES ARE JUICY.

/**This method returns the primitive value of a String object.
 * syntax: string.valueOf()
 * returns: The primitive string value of the specified String object.
 */

var strValue = new String("Apples are round, and Apples are Juicy.");
console.log(strValue.valueOf()); // Output: Apples are round, and Apples are Juicy.

// Output: Apples are round, and Apples are Juicy.

/**
 * codePointAt() returns the Unicode code point starting at a UTF-16 index,
 * or undefined if the index is out of range.
 */
const symbolText = "A\u{1F600}";
console.log("Code point for A:", symbolText.codePointAt(0)); // Output: Code point for A: 65
console.log("Code point for the emoji:", symbolText.codePointAt(1)); // Output: Code point for the emoji: 128512
console.log("Out-of-range code point:", symbolText.codePointAt(3)); // Output: Out-of-range code point: undefined

// Output: Code point for A: 65
// Output: Code point for the emoji: 128512
// Output: Out-of-range code point: undefined

/**
 * endsWith() checks whether a string ends with the specified text.
 * The optional second argument limits the portion of the string to check.
 */
const reportFile = "report.pdf";
console.log("Is a PDF:", reportFile.endsWith(".pdf")); // Output: Is a PDF: true
console.log("Is a CSV:", reportFile.endsWith(".csv")); // Output: Is a CSV: false
console.log("Ends with report at position 6:", reportFile.endsWith("report", 6)); // Output: Ends with report at position 6: true

// Output: Is a PDF: true
// Output: Is a CSV: false
// Output: Ends with report at position 6: true

/**
 * includes() checks whether a string contains the specified text.
 * The optional second argument is the index at which to start searching.
 * The search is case-sensitive.
 */
const deliveryStatus = "Order shipped";
console.log("Has shipped:", deliveryStatus.includes("shipped")); // Output: Has shipped: true
console.log("Has delivered:", deliveryStatus.includes("delivered")); // Output: Has delivered: false
console.log("Has Order from index 1:", deliveryStatus.includes("Order", 1)); // Output: Has Order from index 1: false
console.log("Has Order from negative position:", deliveryStatus.includes("Order", -1)); // Output: Has Order from negative position: true
console.log("Has Shipped with uppercase S:", deliveryStatus.includes("Shipped")); // Output: Has Shipped with uppercase S: false

// Output: Has shipped: true
// Output: Has delivered: false
// Output: Has Order from index 1: false
// Output: Has Order from negative position: true
// Output: Has Shipped with uppercase S: false

/**
 * isWellFormed() checks whether a string has any unpaired UTF-16 surrogates.
 * It requires a runtime and TypeScript library that support ES2024.
 */
const completeEmoji = "\u{1F600}";
const incompleteEmoji = "\uD83D";
console.log("Complete emoji is well-formed:", completeEmoji.isWellFormed()); // Output: Complete emoji is well-formed: true
console.log("Unpaired surrogate is well-formed:", incompleteEmoji.isWellFormed()); // Output: Unpaired surrogate is well-formed: false

// Output: Complete emoji is well-formed: true
// Output: Unpaired surrogate is well-formed: false

/**
 * matchAll() returns an iterator of matches, including capture groups and indexes.
 * A regular expression passed to matchAll() must have the global (g) flag.
 */
const inventory = "apples: 3, oranges: 5";
const itemPattern = /(\w+): (\d+)/g;
for (const match of inventory.matchAll(itemPattern)) {
    console.log(`Item: ${match[1]}, quantity: ${match[2]}, index: ${match.index}`); // Output: Item: apples, quantity: 3, index: 0 | Item: oranges, quantity: 5, index: 11
}

// Output: Item: apples, quantity: 3, index: 0
// Output: Item: oranges, quantity: 5, index: 11

/**
 * normalize() converts Unicode text to a normalization form.
 * The default is NFC, which combines characters where possible.
 */
const composedName: string = "Jos\u00E9";
const decomposedName: string = "Jose\u0301";
console.log("Names equal before normalization:", composedName === decomposedName); // Output: Names equal before normalization: false
console.log("Names equal after NFC normalization:", composedName.normalize("NFC") === decomposedName.normalize("NFC")); // Output: Names equal after NFC normalization: true

// Output: Names equal before normalization: false
// Output: Names equal after NFC normalization: true

/**
 * padEnd() adds characters to the end of a string until it reaches a target length.
 * The padding defaults to spaces; strings already long enough remain unchanged.
 */
const itemName = "Apple";
console.log("Padded label:", itemName.padEnd(10, ".")); // Output: Padded label: Apple.....
console.log("Already long enough:", itemName.padEnd(3, ".")); // Output: Already long enough: Apple

// Output: Padded label: Apple.....
// Output: Already long enough: Apple

/**
 * padStart() adds characters to the beginning of a string until it reaches
 * a target length. Padding defaults to spaces.
 */
const invoiceNumber = "42";
console.log("Padded invoice number:", invoiceNumber.padStart(6, "0")); // Output: Padded invoice number: 000042
console.log("Invoice already long enough:", invoiceNumber.padStart(1, "0")); // Output: Invoice already long enough: 42

// Output: Padded invoice number: 000042
// Output: Invoice already long enough: 42

/**
 * repeat() returns a new string containing the specified number of copies.
 * A count of 0 returns an empty string; a negative count throws a RangeError.
 */
const divider = "-";
console.log("Receipt divider:", divider.repeat(10)); // Output: Receipt divider: ----------
console.log("Zero repetitions:", JSON.stringify(divider.repeat(0))); // Output: Zero repetitions: ""

// Output: Receipt divider: ----------
// Output: Zero repetitions: ""

/**
 * replaceAll() returns a new string with every match replaced.
 * The search is case-sensitive, and regular expressions must use the g flag.
 */
const productList = "apple, orange, apple";
console.log("Updated products:", productList.replaceAll("apple", "pear")); // Output: Updated products: pear, orange, pear
console.log("Original products:", productList); // Output: Original products: apple, orange, apple

// Output: Updated products: pear, orange, pear
// Output: Original products: apple, orange, apple

/**
 * startsWith() checks whether a string begins with the specified text.
 * The optional second argument sets the starting index. It is case-sensitive.
 */
const trackingCode = "ORD-123";
console.log("Is an order code:", trackingCode.startsWith("ORD-")); // Output: Is an order code: true
console.log("Is a return code:", trackingCode.startsWith("RET-")); // Output: Is a return code: false
console.log("Has 123 at index 4:", trackingCode.startsWith("123", 4)); // Output: Has 123 at index 4: true

// Output: Is an order code: true
// Output: Is a return code: false
// Output: Has 123 at index 4: true

/**
 * toWellFormed() returns a new string with unpaired UTF-16 surrogates
 * replaced by the Unicode replacement character (U+FFFD).
 * It requires a runtime and TypeScript library that support ES2024.
 */
const brokenMessage = "Hello \uD83D";
const repairedMessage = brokenMessage.toWellFormed();
console.log("Original message is well-formed:", brokenMessage.isWellFormed()); // Output: Original message is well-formed: false
console.log("Repaired message is well-formed:", repairedMessage.isWellFormed()); // Output: Repaired message is well-formed: true
console.log("Replacement character code point:", repairedMessage.codePointAt(6)); // Output: Replacement character code point: 65533

// Output: Original message is well-formed: false
// Output: Repaired message is well-formed: true
// Output: Replacement character code point: 65533

/**
 * trim() returns a new string without whitespace at either end.
 * It does not remove whitespace between words or change the original string.
 */
const customerName = "  Jane Doe  ";
console.log("Trimmed name:", JSON.stringify(customerName.trim())); // Output: Trimmed name: "Jane Doe"
console.log("Original name:", JSON.stringify(customerName)); // Output: Original name: "  Jane Doe  "

// Output: Trimmed name: "Jane Doe"
// Output: Original name: "  Jane Doe  "

/**
 * trimEnd() returns a new string without whitespace at the end.
 * Whitespace at the beginning is preserved; trimRight() is an alias.
 */
const deliveryAddress = "  123 Main Street  ";
console.log("Address trimmed at end:", JSON.stringify(deliveryAddress.trimEnd())); // Output: Address trimmed at end: "  123 Main Street"
console.log("Original address:", JSON.stringify(deliveryAddress)); // Output: Original address: "  123 Main Street  "

// Output: Address trimmed at end: "  123 Main Street"
// Output: Original address: "  123 Main Street  "

/**
 * trimRight() is an alias for trimEnd(): it removes trailing whitespace
 * while preserving leading whitespace and leaving the original string unchanged.
 */
const productLabel = "  Fresh apples  ";
console.log("Label trimmed on right:", JSON.stringify(productLabel.trimRight())); // Output: Label trimmed on right: "  Fresh apples"
console.log("Same as trimEnd():", productLabel.trimRight() === productLabel.trimEnd()); // Output: Same as trimEnd(): true

// Output: Label trimmed on right: "  Fresh apples"
// Output: Same as trimEnd(): true

/**
 * trimLeft() is an alias for trimStart(): it removes leading whitespace
 * while preserving trailing whitespace and leaving the original string unchanged.
 */
const customerLabel = "  Jane Doe  ";
console.log("Label trimmed on left:", JSON.stringify(customerLabel.trimLeft())); // Output: Label trimmed on left: "Jane Doe  "
console.log("Same as trimStart():", customerLabel.trimLeft() === customerLabel.trimStart()); // Output: Same as trimStart(): true

// Output: Label trimmed on left: "Jane Doe  "
// Output: Same as trimStart(): true

/**
 * [Symbol.iterator]() returns an iterator over a string's Unicode code points.
 * for...of uses this iterator automatically.
 */
const greetingSymbols = "Hi\u{1F600}";
const greetingIterator = greetingSymbols[Symbol.iterator]();
console.log("First:", greetingIterator.next().value); // Output: First: H
console.log("Second:", greetingIterator.next().value); // Output: Second: i
console.log("Third:", greetingIterator.next().value); // Output: Third: 😀
console.log("Finished:", greetingIterator.next().done); // Output: Finished: true

// Output: First: H
// Output: Second: i
// Output: Third: 😀
// Output: Finished: true

/**
 * String.fromCharCode() creates a string from UTF-16 code units.
 * Characters requiring two code units must be supplied as a surrogate pair.
 */
console.log("Letters from codes:", String.fromCharCode(72, 105)); // Output: Letters from codes: Hi
console.log("Emoji from surrogate pair:", String.fromCharCode(0xD83D, 0xDE00)); // Output: Emoji from surrogate pair: 😀

// Output: Letters from codes: Hi
// Output: Emoji from surrogate pair: 😀

/**
 * String.fromCodePoint() creates a string from Unicode code points.
 * Unlike fromCharCode(), it accepts an emoji's full code point directly.
 */
console.log("Letters from code points:", String.fromCodePoint(72, 105)); // Output: Letters from code points: Hi
console.log("Emoji from code point:", String.fromCodePoint(0x1F600)); // Output: Emoji from code point: 😀

// Output: Letters from code points: Hi
// Output: Emoji from code point: 😀

/**
 * String.raw() preserves escape sequences in the literal parts of a template.
 * Expressions inside ${...} are still evaluated normally.
 */
const reportName = "sales";
const reportPath = String.raw`C:\reports\sales\new.txt`;
console.log("Report path:", reportPath); // Output: Report path: C:\reports\sales\new.txt
console.log("Report status:", String.raw`Report: ${reportName}\nReady`); // Output: Report status: Report: sales\nReady

// Output: Report path: C:\reports\sales\new.txt
// Output: Report status: Report: sales\nReady

/** String properties: constructor, length, prototype, name, and indexing. */
const productName = "Tea";
const emojiLabel = "\u{1F600}";
const wrappedProductName = new String(productName);

console.log("Prototype constructor is String:", String.prototype.constructor === String); // Output: Prototype constructor is String: true
console.log("Product name length:", productName.length); // Output: Product name length: 3
console.log("Emoji length in UTF-16 code units:", emojiLabel.length); // Output: Emoji length in UTF-16 code units: 2
console.log("Wrapper inherits String.prototype:", Object.getPrototypeOf(wrappedProductName) === String.prototype); // Output: Wrapper inherits String.prototype: true
console.log("String constructor parameter count:", String.length); // Output: String constructor parameter count: 1
console.log("String constructor name:", String.name); // Output: String constructor name: String
console.log("Character at index 1:", productName[1]); // Output: Character at index 1: e
console.log("Character outside the string:", productName[10]); // Output: Character outside the string: undefined

