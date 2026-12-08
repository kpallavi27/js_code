// Variables declared inside a function belong ONLY to that function.
// Outside code cannot read or overwrite them directly.

const appName = "Focus Session Tracker"; // Global scope (accessible everywhere)

function showAppBanner() {
  const bannerMessage = `Welcome to ${appName}!`; // Function scope (private to this function)
  console.log(bannerMessage);
}

showAppBanner();
// console.log(bannerMessage); // ❌ ReferenceError: bannerMessage is not defined outside

// A closure happens when an inner function remembers variables from its
// outer function EVEN AFTER the outer function has finished running.

function createStudyTracker(subject) {
  // These variables live in createStudyTracker's function scope.
  // Nobody outside can modify `completedSessions` or `totalMinutes` directly.
  let completedSessions = 0;
  let totalMinutes = 0;

  // Helper inside function scope: not exposed directly to outside callers
  function formatSummary() {
    return `[${subject}] Sessions: ${completedSessions} | Total Time: ${totalMinutes} mins`;
  }

  // Returned methods form closures over `subject`, `completedSessions`,
  // `totalMinutes`, and `formatSummary`.
  return {
    logSession(minutes = 25) {
      if (typeof minutes !== "number" || minutes <= 0) {
        console.log("Please enter a positive number of minutes.");
        return formatSummary();
      }
      completedSessions += 1;
      totalMinutes += minutes;
      return formatSummary();
    },

    reset() {
      completedSessions = 0;
      totalMinutes = 0;
      return `Reset tracker for ${subject}.`;
    },

    getStatus() {
      return formatSummary();
    },
  };
}
const jsTracker = createStudyTracker("JavaScript Closures");
const dsaTracker = createStudyTracker("Data Structures");

console.log(jsTracker.logSession(25)); // [JavaScript Closures] Sessions: 1 | Total Time: 25 mins
console.log(jsTracker.logSession(30)); // [JavaScript Closures] Sessions: 2 | Total Time: 55 mins

// Each tracker has its OWN independent closure state:
console.log(dsaTracker.logSession(45)); // [Data Structures] Sessions: 1 | Total Time: 45 mins
console.log(jsTracker.getStatus()); // [JavaScript Closures] Sessions: 2 | Total Time: 55 mins

// Private variables stay protected:
console.log(jsTracker.completedSessions); // undefined (cannot be tampered with directly)
