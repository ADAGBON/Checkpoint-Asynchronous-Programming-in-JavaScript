// Helper: resolves after a given number of milliseconds
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── Task 01: Iterating with Async/Await ────────────────────────────────────
async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    await delay(1000);
    console.log(value);
  }
}

// ─── Task 02 & 03: Awaiting a Call + Error Handling ─────────────────────────

// Simulated API that randomly succeeds or fails
function fakeApiCall(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network error: unable to reach the server."));
      } else {
        resolve({ userId: 1, name: "Alice", email: "alice@example.com" });
      }
    }, 1000);
  });
}

async function awaitCall(shouldFail = false) {
  try {
    const data = await fakeApiCall(shouldFail);
    console.log("API response:", data);
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }
}

// ─── Task 04 (Chaining): Chained Async Functions ────────────────────────────
async function stepOne() {
  await delay(1000);
  console.log("Step 1 complete");
}

async function stepTwo() {
  await delay(1000);
  console.log("Step 2 complete");
}

async function stepThree() {
  await delay(1000);
  console.log("Step 3 complete");
}

async function chainedAsyncFunctions() {
  await stepOne();
  await stepTwo();
  await stepThree();
}

// ─── Task 05 (Concurrent): Awaiting Concurrent Requests ─────────────────────
function fakeApiCallById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, data: `Result from API ${id}` });
    }, 1000);
  });
}

async function concurrentRequests() {
  const [result1, result2] = await Promise.all([
    fakeApiCallById(1),
    fakeApiCallById(2),
  ]);
  console.log("Concurrent results:", result1, result2);
}

// ─── Task 06 (Parallel): Awaiting Parallel Calls ────────────────────────────
function fetchUrl(url) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Response from ${url}`);
    }, 1000);
  });
}

async function parallelCalls(urls) {
  const responses = await Promise.all(urls.map((url) => fetchUrl(url)));
  responses.forEach((response) => console.log(response));
}

// ─── Run all tasks ───────────────────────────────────────────────────────────
async function main() {
  console.log("=== Task 01: Iterating with Async/Await ===");
  await iterateWithAsyncAwait(["apple", "banana", "cherry"]);

  console.log("\n=== Task 02: Awaiting a Call (success) ===");
  await awaitCall(false);

  console.log("\n=== Task 03: Handling Errors (simulated failure) ===");
  await awaitCall(true);

  console.log("\n=== Task 04: Chaining Async Functions ===");
  await chainedAsyncFunctions();

  console.log("\n=== Task 05: Concurrent Requests ===");
  await concurrentRequests();

  console.log("\n=== Task 06: Parallel Calls ===");
  await parallelCalls([
    "https://api.example.com/users",
    "https://api.example.com/posts",
    "https://api.example.com/comments",
  ]);
}

main();
