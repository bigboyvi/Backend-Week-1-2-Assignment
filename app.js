// Part 1: Variables & Data Types

let studentName = "Victory Isibor";
let age = 24;
let course = "Backend Development";
let isRegistered = true;
console.log(`Name: ${studentName}, Age: ${age}, Course: ${course}, IsRegistered: ${isRegistered}`);


// Part 2: Operators
let assignment1 = 40;
let assignment2 = 60;
let averageScore = 45;
let totalScore = assignment1 + assignment2;

console.log(`Average Score: ${averageScore}`);
console.log(`Total Score: ${totalScore}`);

// Part 3: Conditional Statements
let grade;
if (averageScore >=70) {
  grade = "A";
}else if (averageScore >=60) {
  grade = "B";
}else if (averageScore >=50) {
  grade = "C";
}else if (averageScore >=40) {
  grade = "D";
}else {
  grade = "F"
}

console.log(`Grade: ${grade}`);




// Part 4: Arrays
let languages = [
  "JavaScript",
  "Python",
  "Java",
  "PHP",
  "C#"
];
languages.push("C++");
console.log(languages);

languages.pop("C++");
console.log(languages);

languages.unshift("C++");
console.log(languages);

languages.shift("C++");
console.log(languages);

languages.length = 5;
console.log(languages);

//Part 5: Array Methods Challenge
let numbers = [10, 20, 30, 40, 50];
let newNumber = numbers.slice(2)
console.log(newNumber);

numbers.splice(1, "frontend and backend");
console.log(numbers)

//Object
const student = {
  name: "John Doe",
  age: 22,
  course: "Back-end Development",
  level: "Beginner"
};
console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.level);


//Function
function multiply(a, b) {

  return a * b;
};
console.log(multiply(5,7));
console.log(multiply(20, 3));
console.log(multiply(7, 8));

// Part 8: Mini Project – Student Result Checker

function checkResult(score) {
  if (score >= 50) {
    console.log("Pass");
    return "Pass";
  }else {
    console.log("Fail");
    return "Fail";
  }
}

checkResult(70);
checkResult(20);