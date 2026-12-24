const students = [
    { name: "Asha", marks: 82 },
    { name: "Ravi", marks: 91 },
    { name: "Meera", marks: 75 },
    { name: "John", marks: 88 }
];

const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

for (const student of sortedStudents) {
    console.log(`${student.name}:${student.marks}`);
}
