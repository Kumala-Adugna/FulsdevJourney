let studentName = "Abebe";
let mark1 = 85, mark2 = 90, mark3 = 78;

function calculateAverage(mark1,mark2,mark3){
    return (mark1 + mark2 + mark3) /3;
   
}

function checkPassFail(average){
    if(average >= 50){
        return "Pass";
    }else{
        return "Fail";
    }
}

function displayResult(studentName, mark1, mark2, mark3){
    let average = calculateAverage(mark1,mark2,mark3);
    let result = checkPassFail(average);
    console.log(`Student Name: ${studentName}`);
    console.log(`Marks: ${mark1}, ${mark2}, ${mark3}`);
    console.log(`Average: ${average}`);
    console.log(`Result: ${result}`);
}

displayResult(studentName, mark1, mark2, mark3);
displayResult("Mulu", 45, 55, 60);