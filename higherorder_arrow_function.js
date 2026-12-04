// 1. Higher-order function that RETURNS a new function
// Uses an arrow function for concise return logic
const makeMinAmountFilter = (minAmount) => (expense) => expense.amount >= minAmount;

// 2. Higher-order function that TAKES a callback function
// Applies a filter function and a formatter function to a list of expenses
const processExpenses = (expenses, filterFn, formatFn) => {
  return expenses.filter(filterFn).map(formatFn);
};

// Sample data
const expenses = [
  { item: "Coffee", amount: 120 },
  { item: "Groceries", amount: 1450 },
  { item: "Bus Pass", amount: 300 },
  { item: "Book", amount: 650 },
];

// Create a reusable filter for expenses >= 500
const above500 = makeMinAmountFilter(500);

// Pass arrow functions as callbacks into `processExpenses`
const summary = processExpenses(
  expenses,
  above500,
  (exp) => `${exp.item}: ₹${exp.amount}`
);

console.log(summary);
// Output: ["Groceries: ₹1450", "Book: ₹650"]