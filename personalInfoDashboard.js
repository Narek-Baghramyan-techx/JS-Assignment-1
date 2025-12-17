// ===============================
// Variable Declarations
// ===============================
const firstName = "Narek";
const lastName = "Baghramyan";
const birthYear = 2003;
const currentYear = 2025;
const isStudent = true;

const hobbies = ["reading", "traveling", "coding"];

const contact = {
    email: "baghramyannarek300@gmail.com",
    phone: "+374344357478",
    city: "Spitak"
};


// ===============================
// Template Literals & Output
// ===============================
console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`);

console.log(
    `I am ${currentYear - birthYear} years old and currently ${
        isStudent ? "a student" : "not a student"
    }.`
);


// ===============================
// Type Coercion & Comparison
// ===============================
const ageString = '25';
const ageNumber = 25;

console.log(typeof ageString, typeof ageNumber);

if (ageNumber == ageString) {
    console.log("The values are equal using '=='");
}

if (ageNumber === ageString) {
    console.log("The values are equal using '==='");
} else {
    console.log("The values are not equal using '==='");
}


// ===============================
// Conditional Logic (Grading System)
// ===============================
let score = 67;
let grade;

if (score < 60) {
    grade = "F";
} else if (score >= 60 && score <= 69) {
    grade = "D";
} else if (score >= 70 && score <= 79) {
    grade = "C";
} else if (score >= 80 && score <= 89) {
    grade = "B";
} else if (score >= 90 && score <= 100) {
    grade = "A";
}


// ===============================
// Switch Statement (Grade Feedback)
// ===============================
switch (grade) {
    case "F":
        console.log("Needs serious effort");
        break;
    case "D":
        console.log("Try harder");
        break;
    case "C":
        console.log("Keep improving");
        break;
    case "B":
        console.log("Good job");
        break;
    case "A":
        console.log("Excellent work");
        break;
    default:
        console.log("Invalid grade");
}


// ===============================
// Ternary Operator (Pass / Fail)
// ===============================
console.log(
    (grade === "F" || grade === "D")
        ? "You failed."
        : "You passed."
);
