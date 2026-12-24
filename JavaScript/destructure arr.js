const subjects =["Mathematics","Physics" , "Chemistry","Biology","English"];
const [firstSubject, secondSubject, ...remainingSubjects] = subjects;

console.log("First:",firstSubject);
console.log("Second:",secondSubject);
console.log("Remaining:",remainingSubjects);

