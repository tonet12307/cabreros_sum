# Sum Project — Using Array.prototype.reduce()

Short demo that sums all numbers in an array using the ES6 `reduce()` concept.

What it does
- Defines an array of numbers and computes the total using `.reduce()`.

How `reduce()` works (short explanation)
- `reduce()` iterates over an array and accumulates a single value.
- It takes a callback with the signature `(accumulator, currentValue, index, array)`.
- The callback returns the updated accumulator for the next iteration.
- You typically provide an initial accumulator value as the second argument to `reduce()`.

Example (from `index.js`)

const numbers = [1,2,3,4,5];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);

This starts with `acc = 0`, then adds each number to produce the final sum.

Run
- Install nothing — requires Node.js.
- start (opens browser): `npm start`
- or start server only: `npm run dev`
- quick test: `npm test`

API
- `sumArray(arr)` exported from `index.js` — returns the sum of elements in `arr`.

