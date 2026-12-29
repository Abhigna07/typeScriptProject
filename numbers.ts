
/* * npx tsx numbers.ts*/

/** Prints the Number constructor's numeric constants and prototype-related properties. */
function printNumberProperties(): void {
    console.log("Number properties");

    /** Difference between 1 and the next representable number greater than 1. */
    console.log("Number.EPSILON:", Number.EPSILON);

    /** Largest integer that JavaScript can represent exactly. */
    console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);

    /** Largest finite number representable by the Number type. */
    console.log("Number.MAX_VALUE:", Number.MAX_VALUE);

    /** Number.MAX_SAFE_INTEGER is the largest integer JavaScript can represent exactly: 9,007,199,254,740,991 (about 9 × 10^15). Beyond it, some integers lose precision. */

    /** Number.MAX_VALUE is the largest finite number JavaScript can represent: about 1.8 × 10^308. It’s vastly larger, but numbers near that size aren’t precise integers. Values above it become Infinity. */


    /** Smallest integer that JavaScript can represent exactly. */
    console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);

    /** Smallest positive number greater than zero representable by Number. */
    console.log("Number.MIN_VALUE:", Number.MIN_VALUE);

    /** Special numeric value used to represent an invalid number result. */
    console.log("Number.NaN:", Number.NaN);

    /** Special value representing negative infinity. */
    console.log("Number.NEGATIVE_INFINITY:", Number.NEGATIVE_INFINITY);

    /** Special value representing positive infinity. */
    console.log("Number.POSITIVE_INFINITY:", Number.POSITIVE_INFINITY);

    /** Shared prototype object used by Number instances. */
    console.log("typeof Number.prototype:", typeof Number.prototype);

    /** Constructor property on Number.prototype points back to Number. */
    console.log("Number.prototype.constructor.name:", Number.prototype.constructor.name);
}

/** Shows a currency amount using an inherited Number prototype method. */
function printPrototypeAndConstructorExample(): void {
    const amount = 1250.5;

    console.log("\nPrototype and constructor example");
    console.log(
        "Currency amount:",
        amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
        }),
    );
    console.log(
        "Amount uses Number.prototype:",
        Object.getPrototypeOf(amount) === Number.prototype,
    );
    console.log("Amount constructor is Number:", amount.constructor === Number);
}


/**
 * Prints examples of formatting and extracting the primitive value of a number.
 * @param value Number to use for the instance method examples.
 */
function printNumberInstanceMethods(value: number): void {
    console.log("\nNumber instance methods");

    /** Formats the number in exponential notation with two digits after the decimal. */
    console.log("toExponential(2):", value.toExponential(2));

    /** Formats the number with exactly two digits after the decimal. */
    console.log("toFixed(2):", value.toFixed(2));

    /** Formats the number according to the en-US locale with two decimal digits. */
    console.log(
        "toLocaleString(en-US):",
        value.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }),
    );

    /** Formats the number using six significant digits. */
    console.log("toPrecision(6):", value.toPrecision(6));

    /** Converts the number to its string representation. */
    console.log("toString():", value.toString());

    /** Returns the underlying primitive number value. */
    console.log("valueOf():", value.valueOf());

    /**
     * const wrapped = new Number(42);

      console.log(wrapped.valueOf()); // 42 (a number primitive)
     */
}

/** Prints examples of Number's static validation and parsing methods. */
function printNumberStaticMethods(): void {
    console.log("\nNumber static methods");

    /** Checks whether the value is finite without coercing non-number values. */
    console.log("Number.isFinite(123.456):", Number.isFinite(123.456));

    /** Checks whether the value is a finite integer. */
    console.log("Number.isInteger(123):", Number.isInteger(123));

    /** Checks whether the value is NaN without coercing it. */
    console.log("Number.isNaN(Number.NaN):", Number.isNaN(Number.NaN));

    /** Checks whether the integer is within JavaScript's safe integer range. */
    console.log(
        "Number.isSafeInteger(Number.MAX_SAFE_INTEGER):",
        Number.isSafeInteger(Number.MAX_SAFE_INTEGER),
    );

    /** Parses the initial floating-point number from a string. */
    console.log('Number.parseFloat("3.14px"):', Number.parseFloat("3.14px"));

    /** Parses the initial base-10 integer from a string. */
    console.log('Number.parseInt("42px", 10):', Number.parseInt("42px", 10));
}

printNumberProperties();
printPrototypeAndConstructorExample();
printNumberInstanceMethods(123.456);
printNumberStaticMethods();
/*
Output: 

Number properties
Number.EPSILON: 2.220446049250313e-16
Number.MAX_SAFE_INTEGER: 9007199254740991
Number.MAX_VALUE: 1.7976931348623157e+308
Number.MIN_SAFE_INTEGER: -9007199254740991
Number.MIN_VALUE: 5e-324
Number.NaN: NaN
Number.NEGATIVE_INFINITY: -Infinity
Number.POSITIVE_INFINITY: Infinity
typeof Number.prototype: object
Number.prototype.constructor.name: Number

Number instance methods
toExponential(2): 1.23e+2
toFixed(2): 123.46
toLocaleString(en-US): 123.46
toPrecision(6): 123.456
toString(): 123.456
valueOf(): 123.456

Number static methods
Number.isFinite(123.456): true
Number.isInteger(123): true
Number.isNaN(Number.NaN): true
Number.isSafeInteger(Number.MAX_SAFE_INTEGER): true
Number.parseFloat("3.14px"): 3.14
Number.parseInt("42px", 10): 42

*/
