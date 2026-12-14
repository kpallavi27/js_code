/**
 * Demonstrates Synchronous execution, Callbacks, and Asynchronous (async/await)
 * execution in JavaScript. Run with: node sync-async-callbacks.js
 */

// ---------------------------------------------------------------------------
// 1. SYNCHRONOUS EXECUTION
// Runs line by line in order. Each step blocks the next until it finishes.
// ---------------------------------------------------------------------------
function runSynchronousExample() {
  console.log("\n--- 1. Synchronous Execution ---");
  console.log("Step 1: Start");

  const sum = 10 + 25;
  console.log(`Step 2: Calculated sum = ${sum}`);

  console.log("Step 3: End");
}

// ---------------------------------------------------------------------------
// 2. CALLBACKS (Asynchronous pattern using a function passed as an argument)
// Starts a delayed task, lets other code run, and invokes the callback later.
// ---------------------------------------------------------------------------
function fetchUserWithCallback(userId, callback) {
  console.log(`[Callback] Fetching user ${userId}...`);

  setTimeout(() => {
    // Simulating network/database delay
    const user = { id: userId, name: "Aarav" };
    callback(null, user); // Node-style (error, result) callback
  }, 1000);
}

function runCallbackExample() {
  console.log("\n--- 2. Callback Execution ---");
  console.log("Before calling fetchUserWithCallback");

  fetchUserWithCallback(101, (error, user) => {
    if (error) {
      console.error("[Callback] Error:", error);
      return;
    }
    console.log("[Callback] Received user:", user);
  });

  console.log("After calling fetchUserWithCallback (runs before timeout finishes)");
}

// ---------------------------------------------------------------------------
// 3. ASYNCHRONOUS EXECUTION (Promises + async/await)
// Non-blocking execution written in a clean, readable flow.
// ---------------------------------------------------------------------------
function fetchUserWithPromise(userId) {
  return new Promise((resolve, reject) => {
    console.log(`[Async/Await] Fetching user ${userId}...`);

    setTimeout(() => {
      if (!userId) {
        reject(new Error("User ID is required"));
        return;
      }
      resolve({ id: userId, name: "Diya" });
    }, 1000);
  });
}

async function runAsyncAwaitExample() {
  console.log("\n--- 3. Async / Await Execution ---");
  console.log("Before awaiting user");

  try {
    const user = await fetchUserWithPromise(202);
    console.log("[Async/Await] Received user:", user);
  } catch (error) {
    console.error("[Async/Await] Error:", error.message);
  }

  console.log("After awaiting user (runs after await resolves)");
}

// ---------------------------------------------------------------------------
// EXECUTION FLOW
// Run sections sequentially so console output stays easy to read.
// ---------------------------------------------------------------------------
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  runSynchronousExample();

  runCallbackExample();
  await wait(1300); // Wait for callback example's 1000ms timer to finish

  await runAsyncAwaitExample();
}

main();