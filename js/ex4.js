/* Tutorial 4
Example 2 JavaScript code
*/
console.log("Arjun's Output from Tutorial 4 Example 4");

// Declare studentList Array
const studentList = [
  { firstName: "Allan", lastName: "Able", scores: [95, 85, 92, 98] },
  { firstName: "Amy", lastName: "Alexander", scores: [80, 88, 100] },
  { firstName: "Betty", lastName: "Barns", scores: [70, 80, 90, 100] },
  { firstName: "Bob", lastName: "Bones", scores: [75, 85, 95, 85] },
  { firstName: "Cindy", lastName: "Chase", scores: [95, 90, 92, 98] },
  { firstName: "Charles", lastName: "Chips", scores: [88, 99, 90] },
];


// Add 5 extra credit points to every score
for (let student of studentList) {
  for (let i = 0; i < student.scores.length; i++) {
    student.scores[i] += 5;
  }
}

// Add missing exam score to average of existing scores
for (let student of studentList) {
  const total = student.scores.reduce((sum, n) => sum + n, 0);
  const avg = total / student.scores.length;
  student.scores.push(Number(avg.toFixed(2)));
}

// Display results
console.log("Updated Student Results (after extra credit and missing exam):\n");

studentList.forEach((student) => {
  console.log(`Student: ${student.firstName} ${student.lastName}`);
  console.log(`Scores: ${student.scores.join(", ")}`);
  const avg = (
    student.scores.reduce((sum, n) => sum + n, 0) / student.scores.length
  ).toFixed(2);
  console.log(`Average: ${avg}\n`);
});