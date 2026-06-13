# Asynchronous Programming in JavaScript

A checkpoint exercise covering core async patterns in JavaScript using `async/await` and `Promise`.

## Tasks

| Task | Function | Description |
|------|----------|-------------|
| 01 | `iterateWithAsyncAwait` | Loops over an array, logging each value with a 1-second delay between iterations |
| 02 | `awaitCall` | Awaits a simulated API call and logs the resolved data |
| 03 | `awaitCall` (with error) | Same as Task 02 but with a forced rejection — demonstrates `try/catch` error handling |
| 04 | `chainedAsyncFunctions` | Chains three async steps sequentially, each completing before the next begins |
| 05 | `concurrentRequests` | Fires two API calls concurrently with `Promise.all` and logs both results together |
| 06 | `parallelCalls` | Maps an array of URLs to parallel fetch calls and logs each response |

## Concepts Covered

- `async` / `await` syntax
- Sequential vs. concurrent vs. parallel async execution
- Error handling with `try/catch` in async functions
- `Promise.all` for concurrent and parallel requests
- Simulating async work with `setTimeout`-based Promises

## How to Run

```bash
node solution.js
```

No dependencies required — runs with Node.js out of the box.

## Expected Output

```
=== Task 01: Iterating with Async/Await ===
apple
banana
cherry

=== Task 02: Awaiting a Call (success) ===
API response: { userId: 1, name: 'Alice', email: 'alice@example.com' }

=== Task 03: Handling Errors (simulated failure) ===
Something went wrong: Network error: unable to reach the server.

=== Task 04: Chaining Async Functions ===
Step 1 complete
Step 2 complete
Step 3 complete

=== Task 05: Concurrent Requests ===
Concurrent results: { id: 1, data: 'Result from API 1' } { id: 2, data: 'Result from API 2' }

=== Task 06: Parallel Calls ===
Response from https://api.example.com/users
Response from https://api.example.com/posts
Response from https://api.example.com/comments
```
