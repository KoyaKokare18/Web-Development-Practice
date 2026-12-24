const employees = [
    { name: "Asha", department: "IT" },
    { name: "Ravi", department: "HR" },
    { name: "Meera", department: "IT" },
    { name: "John", department: "Finance" },
    { name: "Nila", department: "HR" }
];

const grouped = employees.reduce((groups, employee) => {
    const department = employee.department;

    if (!groups[department]) {
        groups[department] = [];
    }

    groups[department].push(employee.name);
    return groups;
}, {});

console.log(grouped);