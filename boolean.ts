/**npx tsx boolean.ts */

function printSection(title: string): void {
    console.log(`\n=== ${title} ===`);
}

function printBooleanBasics(): void {
    printSection("Boolean primitive and type annotation");

    const isLoggedIn: boolean = true;
    const emailVerified: boolean = true;
    const canOpenAccount: boolean = isLoggedIn && emailVerified;

    console.log("Logged in:", isLoggedIn);
    console.log("Email verified:", emailVerified);
    console.log("Can open account:", canOpenAccount);
}

function printTruthyAndFalsyValues(): void {
    printSection("Truthy and falsy conversions");

    const falsyValues: Array<[string, unknown]> = [
        ["false", false],
        ["zero", 0],
        ["empty string", ""],
        ["null", null],
        ["undefined", undefined],
        ["NaN", Number.NaN],
    ];

    for (const [label, value] of falsyValues) {
        console.log(`Boolean(${label}):`, Boolean(value));
    }

    console.log('Boolean("available"):', Boolean("available"));
    const formValue: unknown = "yes";
    console.log("!!(form value):", !!formValue);
}

function printLogicalOperations(): void {
    printSection("Logical operations");

    const hasPaid: boolean = true;
    const itemInStock: boolean = false;

    console.log("Paid AND in stock:", hasPaid && itemInStock);
    console.log("Paid OR in stock:", hasPaid || itemInStock);
    console.log("NOT paid:", !hasPaid);
}

function printConditionalExamples(): void {
    printSection("Conditionals");

    const age: number = 25;
    const isAdult: boolean = age >= 18;

    if (isAdult) {
        console.log("Age check: You are an adult.");
    } else {
        console.log("Age check: You are not an adult.");
    }

    const orderTotal: number = 80;
    const qualifiesForFreeShipping: boolean = orderTotal >= 50;
    const shippingMessage: string = qualifiesForFreeShipping
        ? "Free shipping"
        : "Shipping fee applies";

    console.log("Shipping:", shippingMessage);
}

function printBooleanObjectPropertiesAndMethods(): void {
    printSection("Boolean object, properties, and methods");

    const consent = new Boolean(true);

    console.log("Boolean.length:", Boolean.length);
    console.log("Boolean.name:", Boolean.name);
    console.log("typeof Boolean.prototype:", typeof Boolean.prototype);
    console.log(
        "Boolean.prototype.constructor is Boolean:",
        Boolean.prototype.constructor === Boolean,
    );
    console.log(
        "Consent inherits from Boolean.prototype:",
        Object.getPrototypeOf(consent) === Boolean.prototype,
    );
    console.log("Consent toString():", consent.toString());
    console.log("Consent valueOf():", consent.valueOf());
    console.log("valueOf() returns a primitive:", typeof consent.valueOf() === "boolean");
    console.log("Consent toLocaleString():", consent.toLocaleString());

    const falseWrapper = new Boolean(false);
    /**falseWrapper is an object created with new Boolean(false). In JavaScript, objects are always truthy—even when they wrap false—so Boolean(falseWrapper) returns true. */
    console.log("A Boolean object wrapping false is truthy:", Boolean(falseWrapper));
    console.log("Its wrapped primitive value:", falseWrapper.valueOf());
}

printBooleanBasics();
printTruthyAndFalsyValues();
printLogicalOperations();
printConditionalExamples();
printBooleanObjectPropertiesAndMethods();

/**Output:
 * 
 * 
 * === Boolean primitive and type annotation ===
Logged in: true
Email verified: true
Can open account: true

=== Truthy and falsy conversions ===
Boolean(false): false
Boolean(zero): false
Boolean(empty string): false
Boolean(null): false
Boolean(undefined): false
Boolean(NaN): false
Boolean("available"): true
!!(form value): true

=== Logical operations ===
Paid AND in stock: false
Paid OR in stock: true
NOT paid: false

=== Conditionals ===
Age check: You are an adult.
Shipping: Free shipping

=== Boolean object, properties, and methods ===
Boolean.length: 1
Boolean.name: Boolean
typeof Boolean.prototype: object
Boolean.prototype.constructor is Boolean: true
Consent inherits from Boolean.prototype: true
Consent toString(): true
Consent valueOf(): true
valueOf() returns a primitive: true
Consent toLocaleString(): true
A Boolean object wrapping false is truthy: true
Its wrapped primitive value: false
 * 
 */
