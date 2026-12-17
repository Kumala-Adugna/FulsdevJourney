let student = {
    name: "Abebe",
    department: "Computer Science",
    marks: {
        mathematics: 85,
        physics: 90,
        programming: 78
    }
};

let studentReference = student; // Reference to the first student object
studentReference.name = "Adana"; // Modifying the name property of the referenced object

console.log("\n----- STUDENT REFERENCE -----");
console.log(`Original Student Name: ${student.name}`); // Output: Adana
console.log(`Referenced Student Name: ${studentReference.name}`); // Output: Adana

studentReference.marks.mathematics = 95; // Modifying the mathematics mark of the referenced object

console.log(`Original Student Mathematics Mark: ${student.marks.mathematics}`); // Output: 95
console.log(`Referenced Student Mathematics Mark: ${studentReference.marks.mathematics}`); // Output: 95

console.log(student === studentReference);