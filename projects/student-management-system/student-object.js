// Calculate student average
function calculateAverage(mark1, mark2, mark3) {
    return (mark1 + mark2 + mark3) / 3;
}

// Check pass or fail
function checkPassFail(average) {
    if (average >= 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}

// Display student result using an object
function displayResult(student) {
    let average = calculateAverage(
        student.mathematics,
        student.physics,
        student.programming
    );

    let result = checkPassFail(average);

    console.log("\n----- STUDENT RESULT -----");
    console.log(`Student Name: ${student.name}`);
    console.log(`Department: ${student.department}`);
    console.log(`Email: ${student.email}`);
    console.log(`Mathematics: ${student.mathematics}`);
    console.log(`Physics: ${student.physics}`);
    console.log(`Programming: ${student.programming}`);
    console.log(`Average: ${average.toFixed(2)}`);
    console.log(`Result: ${result}`);
}

// First student object
let student = {
    name: "Abebe",
    mathematics: 85,
    physics: 90,
    programming: 78,
    department: "Computer Science",
    email: "abebe@example.com"
};

// Second student object
let student2 = {
    name: "Mulu",
    mathematics: 45,
    physics: 55,
    programming: 60,
    department: "Software Engineering",
    email: "mulu@example.com"
};

// Display both student results
displayResult(student);
displayResult(student2);