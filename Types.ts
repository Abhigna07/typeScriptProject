/**
 * Examples of TypeScript's built-in and user-defined types.
 * These declarations can be used as a quick reference or imported elsewhere.
 * npx tsx Types.ts
 */

/**
 * `any` disables type checking for this value. Prefer `unknown` when the
 * value's type is not known, because `unknown` must be narrowed before use.
 *
 * @example
 * const flexible: any = "hello"
 * flexible.toFixed() // Compiles, but throws at runtime because strings lack toFixed().
 */
export const anyExample: any = "This value can be reassigned to another type"

/**
 * `unknown` can hold any value, but requires a type check before use.
 *
 * @example
 * let safe: unknown = "hello"
 * safe.toFixed() // TypeScript error until safe is narrowed.
 * if (typeof safe === "string") safe.toUpperCase() // Safe after narrowing.
 */
export const unknownExample: unknown = "Check the value before using it"

/**
 * `number` represents integer and floating-point values; TypeScript has no
 * separate integer type.
 */
export const numberExamples: {
  integer: number
  decimal: number
  binary: number
  hexadecimal: number
} = {
  integer: 30,
  decimal: 30.5,
  binary: 0b11110,
  hexadecimal: 0x1e
}

/** `string` represents text; strings can use single quotes, double quotes, or backticks. */
export const stringExamples: { single: string; double: string; template: string } = {
  single: 'Hello',
  double: "TypeScript",
  template: `Welcome to ${"TypeScript"}`
}

/** `boolean` represents either `true` or `false`. */
export const booleanExample: boolean = true

/**
 * `symbol` creates a unique primitive value, useful as a collision-safe
 * property key.
 */
export const symbolExample: symbol = Symbol("unique-key")

/**
 * `null` represents an intentional absence of a value. It is distinct from
 * `undefined`, which commonly represents a missing or uninitialized value.
 */
export const nullExample: null = null

/**
 * `undefined` represents an absent or uninitialized value. Unlike `null`,
 * it often occurs when an optional value has not been provided.
 */
export let undefinedExample: undefined = undefined

/**
 * `object` accepts non-primitive values, but does not describe their
 * individual properties. Prefer an interface or a more specific object type.
 */
export const objectExample: object = { name: "Asha" }

/**
 * `void` is commonly used for functions that perform an action without
 * returning a useful value.
 * @returns Nothing.
 */
export function voidExample(): void {
  console.log("This function logs a message and returns no value.")
}

/**
 * `never` represents a value that cannot occur, for example because a
 * function always throws instead of returning.
 * @throws Always throws an error.
 */
export function neverExample(): never {
  throw new Error("This function never returns")
}

/** `Array<T>` and `T[]` both describe arrays whose elements have type `T`. */
export const arrayExamples: { shorthand: number[]; generic: Array<string> } = {
  shorthand: [1, 2, 3],
  generic: ["red", "green", "blue"]
}

/**
 * A tuple describes an array with a known order, length, and type for each
 * position.
 */
export const tupleExample: [string, number] = ["Asha", 30]

/** An enum groups related named constant values. */
export enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

/** An enum member can be used as a value with the enum's type. */
export const enumExample: Color = Color.Green

/** An interface describes the shape an object must have. */
export interface Person {
  name: string
  age: number
  nickname?: string
}

/** This object satisfies the `Person` interface. */
export const interfaceExample: Person = {
  name: "Asha",
  age: 30
}

/** A class defines a constructible object type with fields and methods. */
export class Employee implements Person {
  constructor(
    public name: string,
    public age: number,
    public role: string
  ) {}

  /**
   * Returns a short description of this employee.
   * @returns The employee's name and role.
   */
  describe(): string {
    return `${this.name} works as ${this.role}`
  }
}

/** A class instance can be typed by the class or by a compatible interface. */
export const classExample: Employee = new Employee("Sam", 28, "tester")

/** A type alias can give a descriptive name to a union of possible values. */
export type Status = "pending" | "approved" | "rejected"

/** This value must be one of the string literals in `Status`. */
export const unionExample: Status = "approved"

/**
 * Narrows an `unknown` value to a string before using it.
 * @param value - A value whose type is not known.
 * @returns The string value, or a message describing its actual type.
 */
export function narrowUnknown(value: unknown): string {
  if (typeof value === "string") {
    return value.toUpperCase()
  }

  return `Not a string (type: ${typeof value})`
}

console.log("anyExample:", anyExample)
console.log("unknownExample:", unknownExample)
console.log("numberExamples:", numberExamples)
console.log("stringExamples:", stringExamples)
console.log("booleanExample:", booleanExample)
console.log("symbolExample:", symbolExample)
console.log("nullExample:", nullExample)
console.log("undefinedExample:", undefinedExample)
console.log("objectExample:", objectExample)
console.log("arrayExamples:", arrayExamples)
console.log("tupleExample:", tupleExample)
console.log("enumExample:", enumExample)
console.log("interfaceExample:", interfaceExample)
console.log("classExample:", classExample)
console.log("classExample.describe():", classExample.describe())
console.log("unionExample:", unionExample)
console.log('narrowUnknown("hello"):', narrowUnknown("hello"))
console.log("narrowUnknown(42):", narrowUnknown(42))
voidExample()
