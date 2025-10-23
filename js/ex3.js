/* Tutorial 4
Example 2 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 3");



// Declare studentList Array
const studentList = [
  { firstName: "Allan", lastName: "Able", scores: [95, 85, 92, 98] },
  { firstName: "Amy", lastName: "Alexander", scores: [80, 88, 100] },
  { firstName: "Betty", lastName: "Barns", scores: [70, 80, 90, 100] },
  { firstName: "Bob", lastName: "Bones", scores: [75, 85, 95, 85] },
  { firstName: "Cindy", lastName: "Chase", scores: [95, 90, 92, 98] },
  { firstName: "Charles", lastName: "Chips", scores: [88, 99, 90] },
];

// --- Helper functions ---

// Minimum using reduce 
const getMin = (arr) => arr.reduce((min, n) => (n < min ? n : min), arr[0]);

// Maximum using reduce 
const getMax = (arr) => arr.reduce((max, n) => (n > max ? n : max), arr[0]);

// Average using reduce
const getAverage = (arr) => arr.reduce((sum, n) => sum + n, 0) / arr.length;

// ----- Function processing pipeline ------
const cLastNameResults = studentList
  // Filter students with last name starts with "C"
  .filter((student) => student.lastName.startsWith("C"))
  // Map to new objects with computed stats
  .map((student) => {
    const min = getMin(student.scores);
    const max = getMax(student.scores);
    const avg = getAverage(student.scores);
    return {
      firstName: student.firstName,
      lastName: student.lastName,
      minScore: min,
      maxScore: max,
      avgScore: avg.toFixed(2),
    };
  });

// Output
console.log("Students whose last name begins with 'C':");
console.log(cLastNameResults);