// Returns a Promise (a ticket for a future result)
function fetchDiskUsage(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Could not read disk usage"));
      } else {
        resolve("34% disk space free");
      }
    }, 500);
  });
}

// .then() = success, .catch() = error
fetchDiskUsage(false)
  .then((result) => {
    console.log("Success:", result);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });