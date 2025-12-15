const firstName = "John";
const lastName = "Doe";
const birthYear = 1990;
const currentYear = 2025;
const isStudent = true;
const hobbies = ["reading", "traveling", "coding"];
const contact = {
    email: "john.doe@mail.ru",
    phone: "+1234567890",
    city: "New York"
};

console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`)

console.log(`I am ${currentYear - birthYear} years old and currently ${isStudent ? "a student" : "not a student"}.`)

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

let score = 67;

console.log("Your score is:", score);

if (score >= 70) {
    console.log("You passed the exam.");
}

else {
    console.log("You failed.");
}

if (score >= 90) {
    console.log("Excellent work!");
}

else if (score >= 80) {
    console.log("Good job!");
}

else if (score >= 70) {
    console.log("Keep improving.");
}

else if (score >= 60) {
    console.log("Try harder.");
}

else if (score < 60) {
    console.log("Needs serious effort.");
}