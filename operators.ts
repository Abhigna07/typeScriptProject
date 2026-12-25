/**
 * Examples for TypeScript and JavaScript operators.
 * Run this file with: npx tsx operators.ts
 */

export interface Person {
  name: string
  age: number
}

type PersonKey = keyof Person

interface OptionalProfile {
  name: string
  nickname?: string
}

class Animal {
  constructor(public name: string) {}
}

class Dog extends Animal {
  bark(): string {
    return "Woof"
  }
}

/**
 * Demonstrates the arithmetic binary and unary operators.
 * @param a - First numeric operand.
 * @param b - Second numeric operand.
 * @returns Calculated arithmetic values.
 */
export function arithmeticExamples(a: number, b: number): object {
  let prefixIncrement = a
  let postfixIncrement = a
  let prefixDecrement = b
  let postfixDecrement = b

  return {
    addition: a + b,
    subtraction: a - b,
    multiplication: a * b,
    division: b === 0 ? "Cannot divide by zero" : a / b,
    remainder: b === 0 ? "Cannot calculate remainder by zero" : a % b,
    exponentiation: a ** b,
    /*
+("12") uses the unary plus operator. It converts the string "12" into the number 12
If conversion fails, the result is NaN ex: +"hello" // NaN
    */
    unaryPlus: +("12"),
    unaryNegation: -a,
    /*
++value // Decrease/increase before returning
value++ // Return first, then decrease/increase
    */
    prefixIncrement: ++prefixIncrement,
    postfixIncrement: postfixIncrement++,
    postfixIncrementValueAfterExpression: postfixIncrement,
    /*
--prefixDecrement is prefix decrement: it decreases the variable first, then returns the new value.
postfixDecrement-- is postfix decrement: it returns the current value first, then decreases the variable.
postfixDecrementValueAfterExpression shows the variable after that decrease.
    */
    prefixDecrement: --prefixDecrement,
    postfixDecrement: postfixDecrement--,
    postfixDecrementValueAfterExpression: postfixDecrement
  }
}

/**
 * Demonstrates relational and equality operators.
 * @param a - First value.
 * @param b - Second value.
 * @returns Boolean results for every relational/equality operator.
 */
export function relationalExamples(a: number, b: number): object {
  return {
    greaterThan: a > b,
    lessThan: a < b,
    greaterThanOrEqual: a >= b,
    lessThanOrEqual: a <= b,
    looseEquality: (10 as unknown) == ("10" as unknown),
    looseInequality: (10 as unknown) != ("20" as unknown),
    strictEquality: a === b,
    strictInequality: a !== b
  }
}

/**
 * Demonstrates logical operators and short-circuit behavior.
 *
 * The `&&` operator returns the first falsy operand or the last operand.
 * The `||` operator returns the first truthy operand or the last operand.
 * The `!` operator reverses a boolean value.
 *
 * The nullish coalescing operator (`??`) differs from logical OR (`||`):
 * - `??` uses the right operand only for `null` or `undefined`.
 * - `||` uses the right operand for every falsy value, such as `0`, `""`, and `false`.
 * @param a - First operand.
 * @param b - Second operand.
 * @returns Boolean and nullish-coalescing results.
 */
export function logicalExamples(a: number, b: number): object {
  return {
    logicalAnd: a > 0 && b > 0,
    logicalOr: a > 0 || b > 0,
    logicalNot: !(a > 0),


    /*- || → Checks for falsy values.
    - ?? → Checks only for null and undefined. */
    /** `??` uses `b` because `null` is a nullish value. */
    nullishCoalescing: (null as number | null) ?? b,

    /** `||` considers `0` falsy, so it returns `b`. */
    orFallback: 0 || b,

    /** `??` considers `0` non-nullish, so it keeps `0`. */
    nullishFallback: 0 ?? b
  }
}

/**
 * Demonstrates logical assignment operators.
 * @param initialAnd - Initial value for `&&=`.
 * @param initialOr - Initial value for `||=`.
 * @param initialNullish - Initial value for `??=`.
 * @returns Values after each logical assignment.
 */
export function logicalAssignmentExamples(
  initialAnd: number,
  initialOr: number,
  initialNullish: number | null
): object {
  let andValue: number = initialAnd
  let orValue: number = initialOr
  let nullishValue: number | null = initialNullish

  andValue &&= 50
  orValue ||= 50
  nullishValue ??= 50

  /*
Equivalent to andValue = andValue && 50.
Assigns 50 only when andValue is truthy.
If initialAnd = 1, the result is 50.

Equivalent to orValue = orValue || 50.
Assigns 50 only when orValue is falsy.
If initialOr = 0, the result is 50.

Equivalent to nullishValue = nullishValue ?? 50.
Assigns 50 only when nullishValue is null or undefined.
0 would remain unchanged because it is not nullish.
  */

  return { andAssignment: andValue, orAssignment: orValue, nullishAssignment: nullishValue }
}

/**
 * Demonstrates bitwise operators using integer operands.
 * @param a - First integer operand.
 * @param b - Second integer operand.
 * @returns Bitwise operation results.
 */
export function bitwiseExamples(a: number, b: number): object {
  return {
    bitwiseAnd: a & b,
    bitwiseOr: a | b,
    bitwiseXor: a ^ b,
    bitwiseNotA: ~a,
    leftShift: a << b,
    signedRightShift: a >> b,
    unsignedRightShift: a >>> b
  }
}

/**
 * Demonstrates all common arithmetic, compound, and bitwise assignment operators.
 * @param initialValue - Starting value.
 * @returns The value produced by each assignment operation.
 */
export function assignmentExamples(initialValue: number): object {
  let assignment = initialValue
  assignment = 10

  let add = initialValue
  add += 5

  let subtract = initialValue
  subtract -= 5

  let multiply = initialValue
  multiply *= 5

  let divide = initialValue
  divide /= 5

  let remainder = initialValue
  remainder %= 5

  let exponent = initialValue
  exponent **= 2

  let leftShift = initialValue
  leftShift <<= 1

  let rightShift = initialValue
  rightShift >>= 1

  let unsignedRightShift = initialValue
  unsignedRightShift >>>= 1

  let bitwiseAnd = initialValue
  bitwiseAnd &= 3

  let bitwiseOr = initialValue
  bitwiseOr |= 3

  let bitwiseXor = initialValue
  bitwiseXor ^= 3

  return {
    assignment,
    addAssignment: add,
    subtractAssignment: subtract,
    multiplyAssignment: multiply,
    divideAssignment: divide,
    remainderAssignment: remainder,
    exponentAssignment: exponent,
    leftShiftAssignment: leftShift,
    rightShiftAssignment: rightShift,
    unsignedRightShiftAssignment: unsignedRightShift,
    bitwiseAndAssignment: bitwiseAnd,
    bitwiseOrAssignment: bitwiseOr,
    bitwiseXorAssignment: bitwiseXor
  }
}

/**
 * Demonstrates the ternary/conditional operator.
 * @param score - Numeric score.
 * @returns A pass or fail label.
 */
export function conditionalExample(score: number): string {
  return score >= 40 ? "Pass" : "Fail"
}

/**
 * Demonstrates string concatenation and template-literal interpolation.
 * @param firstName - First name.
 * @param lastName - Last name.
 * @returns Concatenated and interpolated strings.
 */
export function stringExamples(firstName: string, lastName: string): object {
  const concatenated = "Hello " + firstName + " " + lastName
  const interpolated = `Hello ${firstName} ${lastName}`

  return { concatenated, interpolated }
}

/**
 * Demonstrates property access, element access, optional chaining, and nullish fallback.
 * @param profile - A profile that may be missing.
 * @returns Safely accessed property values.
 */
export function accessAndOptionalExamples(profile?: OptionalProfile): object {
  const nameByProperty = profile?.name
  const nameByElement = profile?.["name"]
  const nicknameByProperty = profile?.nickname

  return {
    nameByProperty,
    nameByElement,
    nicknameByProperty,
    displayName: profile?.nickname ?? profile?.name ?? "Guest"
  }
}

/**
 * need to study more on this - 25th Dec
 * Demonstrates spread and rest syntax.
 * @param first - First number.
 * @param remaining - Remaining numbers collected by rest syntax.
 * @returns Spread-array and spread-object examples.
 */
export function spreadAndRestExamples(first: number, ...remaining: number[]): object {
  const array = [first, ...remaining]
  const sum = (...values: number[]): number =>
    values.reduce((total, value) => total + value, 0)
  const person: Person = { name: "Asha", age: 25 }
  const updatedPerson = { ...person, age: 26 }

  return {
    spreadArray: array,
    restSum: sum(...array),
    spreadObject: updatedPerson
  }
}

/**
 * Demonstrates the `in` and `delete` operators.
 * @returns Property existence and deletion results.
 */
export function inAndDeleteExamples(): object {
  const profile: OptionalProfile = { name: "Sam", nickname: "Sammy" }
  const hasNameBefore = "name" in profile
  const hasNicknameBefore = "nickname" in profile

  delete profile.nickname

  return {
    hasNameBefore,
    hasNicknameBefore,
    hasNicknameAfter: "nickname" in profile
  }
}

/**
 * Demonstrates the `typeof` and `instanceof` operators.
 * @returns Runtime type information.
 */
export function typeExamples(): object {
  const dog: Animal = new Dog("Bruno")

  return {
    typeofNumber: typeof 42,
    typeofString: typeof "TypeScript",
    typeofBoolean: typeof true,
    typeofObject: typeof {},
    typeofUndefined: typeof undefined,
    instanceOfDog: dog instanceof Dog,
    instanceOfAnimal: dog instanceof Animal
  }
}

/**
 * Demonstrates TypeScript's `keyof`, `as`, `satisfies`, and non-null assertion operators.
 * @param person - A person value.
 * @returns Type assertion examples and a valid person key.
 */
export function typeScriptTypeExamples(person: Person): object {
  const key: PersonKey = "name"
  const assertedValue = person as Person
  const nonNullPerson = person!
  const config = { name: "TypeScript", retries: 3 } satisfies {
    name: string
    retries: number
  }

  return { key, assertedValue, nonNullPerson, config }
}

/**
 * Demonstrates the `void` and comma operators.
 * @returns The result of the void expression and comma expression.
 */
export function miscellaneousExamples(): object {
  const voidResult: undefined = void (5 + 10)
  const commaResult = (5 + 10, 20 + 30)

  return { voidResult, commaResult }
}

/**
 * Demonstrates the `await` operator.
 * @returns A resolved Promise value.
 */
export async function awaitExample(): Promise<string> {
  const value = await Promise.resolve("Promise resolved")
  return value
}

/**
 * Runs the examples and prints their results.
 * @returns Nothing; it writes all examples to the console.
 */
export async function runExamples(): Promise<void> {
  console.log("Arithmetic:", arithmeticExamples(10, 5))
  console.log("Relational:", relationalExamples(10, 20))
  console.log("Logical:", logicalExamples(10, 20))
  console.log("Logical assignment:", logicalAssignmentExamples(1, 0, null))
  console.log("Bitwise:", bitwiseExamples(2, 3))
  console.log("Assignment:", assignmentExamples(10))
  console.log("Conditional:", conditionalExample(75))
  console.log("Strings:", stringExamples("Asha", "Sharma"))
  console.log("Access and optional:", accessAndOptionalExamples({ name: "Asha", nickname: "Ash" }))
  console.log("Spread and rest:", spreadAndRestExamples(1, 2, 3, 4))
  console.log("In and delete:", inAndDeleteExamples())
  console.log("Type operators:", typeExamples())
  console.log("TypeScript operators:", typeScriptTypeExamples({ name: "Asha", age: 25 }))
  console.log("Miscellaneous:", miscellaneousExamples())
  console.log("Await:", await awaitExample())
}

void runExamples()

/* output

Arithmetic: {
  addition: 15,
  subtraction: 5,
  multiplication: 50,
  division: 2,
  remainder: 0,
  exponentiation: 100000,
  unaryPlus: 12,
  unaryNegation: -10,
  prefixIncrement: 11,
  postfixIncrement: 10,
  postfixIncrementValueAfterExpression: 11,
  prefixDecrement: 4,
  postfixDecrement: 5,
  postfixDecrementValueAfterExpression: 4
}
Relational: {
  greaterThan: false,
  lessThan: true,
  greaterThanOrEqual: false,
  lessThanOrEqual: true,
  looseEquality: true,
  looseInequality: true,
  strictEquality: false,
  strictInequality: true
}
Logical: {
  logicalAnd: true,
  logicalOr: true,
  logicalNot: false,
  nullishCoalescing: 20,
  orFallback: 20,
  nullishFallback: 0
}
Logical assignment: { andAssignment: 50, orAssignment: 50, nullishAssignment: 50 }
Bitwise: {
  bitwiseAnd: 2,
  bitwiseOr: 3,
  bitwiseXor: 1,
  bitwiseNotA: -3,
  leftShift: 16,
  signedRightShift: 0,
  unsignedRightShift: 0
}
Assignment: {
  assignment: 10,
  addAssignment: 15,
  subtractAssignment: 5,
  multiplyAssignment: 50,
  divideAssignment: 2,
  remainderAssignment: 0,
  exponentAssignment: 100,
  leftShiftAssignment: 20,
  rightShiftAssignment: 5,
  unsignedRightShiftAssignment: 5,
  bitwiseAndAssignment: 2,
  bitwiseOrAssignment: 11,
  bitwiseXorAssignment: 9
}
Conditional: Pass
Strings: {
  concatenated: 'Hello Asha Sharma',
  interpolated: 'Hello Asha Sharma'
}
Access and optional: {
  nameByProperty: 'Asha',
  nameByElement: 'Asha',
  nicknameByProperty: 'Ash',
  displayName: 'Ash'
}
Spread and rest: {
  spreadArray: [ 1, 2, 3, 4 ],
  restSum: 10,
  spreadObject: { name: 'Asha', age: 26 }
}
In and delete: {
  hasNameBefore: true,
  hasNicknameBefore: true,
  hasNicknameAfter: false
}
Type operators: {
  typeofNumber: 'number',
  typeofString: 'string',
  typeofBoolean: 'boolean',
  typeofObject: 'object',
  typeofUndefined: 'undefined',
  instanceOfDog: true,
  instanceOfAnimal: true
}
TypeScript operators: {
  key: 'name',
  assertedValue: { name: 'Asha', age: 25 },
  nonNullPerson: { name: 'Asha', age: 25 },
  config: { name: 'TypeScript', retries: 3 }
}
Miscellaneous: { voidResult: undefined, commaResult: 50 }
Await: Promise resolved

*/

