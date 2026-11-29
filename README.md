# JavaScript Development

A structured learning repository focused on modern JavaScript (ES6+) fundamentals, practical exercises, and coding challenges.

## Learning Objectives

- Build a strong foundation in JavaScript.
- Understand modern ES6+ features.
- Improve problem-solving and programming skills.
- Prepare for React Native development.

## Technologies

- JavaScript (ES6+)
- TypeScript
- Node.js
- Cursor IDE
- Git & GitHub

## Learning Roadmap

- [x] Day 1 - JavaScript Fundamentals
- [x] Day 2 - Control Flow
- [x] Day 3 - Functions and Arrow Functions
- [x] Day 4 - Spread, Rest and Destructuring
- [x] Day 5 - Review and Coding Challenges
- [x] Day 6 - Callbacks and Promises
- [x] Day 7 - Working with Promises
- [x] Day 8 - async and await
- [x] Day 9 - TypeScript Basic Types
- [x] Day 10 - Async TypeScript Practice
- [x] Day 11 - Interfaces
- [x] Day 12 - Custom Types and Type Aliases
- [x] Day 13 - map, filter, and reduce
- [x] Day 14 - forEach, find, some, and every
- [x] Day 15 - TypeScript and Array Practice
- [x] Day 16 - React and Functional Components
- [x] Day 17 - Props
- [x] Day 18 - useState
- [x] Day 19 - useEffect
- [x] Day 20 - React Practice Project

## Day 1 - JavaScript Fundamentals

### Variables

- var
- let
- const
- Variable declaration and reassignment

### Data Types

- String
- Number
- Boolean
- Undefined
- Null
- Symbol
- BigInt
- Object
- Array
- Function

### Operators

- Arithmetic Operators
- Assignment Operators
- Comparison Operators
- Logical Operators

## Day 2 - Control Flow

- if / else / else if
- for and for...of
- while and do-while
- switch

## Day 3 - Functions and Arrow Functions

- Function declaration
- Function expression
- Arrow functions and `this`
- Parameters, default values, and return

## Day 4 - Spread, Rest and Destructuring

- Spread for arrays, objects, and function calls
- Rest in parameters, arrays, and objects
- Array and object destructuring

## Day 5 - Review and Coding Challenges

- Short review of days 1-4
- Filter odd numbers and double them
- Add a `canVote` property to person objects
- Calculator with `switch` and division by zero

## Day 6 - Callbacks and Promises

- Synchronous and asynchronous execution
- Callbacks
- Callback hell
- Promise states: pending, fulfilled, rejected

## Day 7 - Working with Promises

- `new Promise`, `resolve`, and `reject`
- `.then()`
- `.catch()`
- `.finally()`

## Day 8 - async and await

- `async` functions
- `await`
- `try...catch`
- Refactoring a Promise chain to `async/await`

## Day 9 - TypeScript Basic Types

- `number`, `string`, and `boolean`
- `number[]` and `Array<string>`
- Object type literals
- `any` and `void`

## Day 10 - Async TypeScript Practice

- `User` interface and `Promise<User[]>`
- `async/await` with `try...catch`
- Typed Promise chain that uppercases a string

## Day 11 - Interfaces

- Interface declarations
- Classes that implement an interface
- Optional and `readonly` properties
- Extending interfaces

## Day 12 - Custom Types and Type Aliases

- `type` aliases
- Union types with `|`
- Intersection types with `&`
- Literal types

## Day 13 - map, filter, and reduce

- `map`
- `filter`
- `reduce`
- Chaining the three methods

## Day 14 - forEach, find, some, and every

- `forEach`
- `find`
- `some`
- `every`

## Day 15 - TypeScript and Array Practice

- Filter active users and map them to `TransformedUser`
- Inventory total with `reduce`, lookup with `find`, stock check with `some` and `every`

## Day 16 - React and Functional Components

- React renders a description of the UI
- JSX
- A functional component
- `createRoot` mounts the tree

## Day 17 - Props

- Strings, numbers, booleans, objects, and functions as props
- TypeScript interfaces for props
- Default values for optional props

## Day 18 - useState

- State compared with props
- A counter and a separate name state
- Updater functions that trigger a re-render

## Day 19 - useEffect

- An effect that runs once on mount
- An effect that runs when `adet` changes
- A timer cleanup when the child unmounts

## Day 20 - React Practice Project

- Typed to-do list
- Item rows receive the task and a remove function through props
- `useState` holds the draft and the list
- `useEffect` updates the item count

## Project Structure

```text
javascript-development/
├── 01-javascript-fundamentals/
│   ├── variables.js
│   ├── data-types.js
│   └── operators.js
├── 02-control-flow/
│   ├── if-else.js
│   ├── for-loops.js
│   ├── while-loops.js
│   └── switch.js
├── 03-functions/
│   ├── function-declaration.js
│   ├── function-expression.js
│   ├── arrow-functions.js
│   └── parameters-return.js
├── 04-spread-rest-destructuring/
│   ├── spread.js
│   ├── rest.js
│   └── destructuring.js
├── 05-review-challenges/
│   ├── review.js
│   ├── array-manipulation.js
│   ├── object-transformation.js
│   └── calculator.js
├── 06-callbacks-promises/
│   ├── sync-vs-async.js
│   ├── callbacks.js
│   ├── callback-hell.js
│   └── promises-intro.js
├── 07-working-with-promises/
│   ├── create-promise.js
│   └── then-catch-finally.js
├── 08-async-await/
│   ├── async-await.js
│   ├── try-catch.js
│   └── promise-to-async.js
├── 09-typescript-basics/
│   ├── basic-types.ts
│   ├── arrays-objects.ts
│   └── any-void.ts
├── 10-async-typescript-practice/
│   ├── fetch-users.ts
│   └── promise-chain.ts
├── 11-interfaces/
│   ├── define-interface.ts
│   ├── class-implements.ts
│   ├── optional-readonly.ts
│   └── extending-interfaces.ts
├── 12-custom-types/
│   ├── type-aliases.ts
│   ├── union-intersection.ts
│   └── literal-types.ts
├── 13-array-map-filter-reduce/
│   ├── map.js
│   ├── filter.js
│   ├── reduce.js
│   └── chaining.js
├── 14-array-search-methods/
│   ├── for-each.js
│   ├── find.js
│   └── some-every.js
├── 15-typescript-practice/
│   ├── user-transform.ts
│   └── inventory.ts
├── react-basics/
│   ├── index.html
│   └── src/
│       ├── day16/
│       ├── day17/
│       ├── day18/
│       ├── day19/
│       └── day20/
├── package.json
├── tsconfig.json
└── README.md
```

## Running the Examples

Make sure Node.js is installed.

```bash
node 01-javascript-fundamentals/variables.js
node 01-javascript-fundamentals/data-types.js
node 01-javascript-fundamentals/operators.js

node 02-control-flow/if-else.js
node 02-control-flow/for-loops.js
node 02-control-flow/while-loops.js
node 02-control-flow/switch.js

node 03-functions/function-declaration.js
node 03-functions/function-expression.js
node 03-functions/arrow-functions.js
node 03-functions/parameters-return.js

node 04-spread-rest-destructuring/spread.js
node 04-spread-rest-destructuring/rest.js
node 04-spread-rest-destructuring/destructuring.js

node 05-review-challenges/review.js
node 05-review-challenges/array-manipulation.js
node 05-review-challenges/object-transformation.js
node 05-review-challenges/calculator.js

node 06-callbacks-promises/sync-vs-async.js
node 06-callbacks-promises/callbacks.js
node 06-callbacks-promises/callback-hell.js
node 06-callbacks-promises/promises-intro.js

node 07-working-with-promises/create-promise.js
node 07-working-with-promises/then-catch-finally.js

node 08-async-await/async-await.js
node 08-async-await/try-catch.js
node 08-async-await/promise-to-async.js

node 13-array-map-filter-reduce/map.js
node 13-array-map-filter-reduce/filter.js
node 13-array-map-filter-reduce/reduce.js
node 13-array-map-filter-reduce/chaining.js

node 14-array-search-methods/for-each.js
node 14-array-search-methods/find.js
node 14-array-search-methods/some-every.js
```

TypeScript files are compiled first. `npm install` is only needed once.

```bash
npm install
npx tsc
node dist/09-typescript-basics/basic-types.js
node dist/09-typescript-basics/arrays-objects.js
node dist/09-typescript-basics/any-void.js
node dist/10-async-typescript-practice/fetch-users.js
node dist/10-async-typescript-practice/promise-chain.js
node dist/11-interfaces/define-interface.js
node dist/11-interfaces/class-implements.js
node dist/11-interfaces/optional-readonly.js
node dist/11-interfaces/extending-interfaces.js
node dist/12-custom-types/type-aliases.js
node dist/12-custom-types/union-intersection.js
node dist/12-custom-types/literal-types.js
node dist/15-typescript-practice/user-transform.js
node dist/15-typescript-practice/inventory.js
```

The React lessons run in the browser.

```bash
cd react-basics
npm install
npm run dev
```

## Author

Buse Nur Yurdakul

This repository will be updated throughout my JavaScript learning journey.
