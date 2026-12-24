const studentMarks = new Map();

studentMarks.set("Anu", 92);
studentMarks.set("Ravi", 85);
studentMarks.set("Meera", 96);

console.log("Anu's marks:", studentMarks.get("Anu"));
console.log("Does John exist?", studentMarks.has("John"));
console.log("Number of students:", studentMarks.size);

studentMarks.set("Ravi", 90);

console.log("Updated Ravi marks:", studentMarks.get("Ravi"));