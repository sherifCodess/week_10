let studentName: string = "Tunde";
let studentsAge: number = 21;
let isEnrolled: boolean = true;

// let courseName: number = "Frontend Development"
// FIX
let courseName: string = "Frontend Development";

function addNumbers(a: number, b: number): number {
  return a + b;
}

function isAdult(age: number): boolean {
  return age >= 18;
}

function getArea(width: number, height: number): number {
  return width * height;
}

interface Student {
  id: number;
  name: string;
  age: number;
  course: string;
  isActive: boolean;
}

// Student Objects
const student1: Student = {
  id: 1,
  name: "Ada Okafor",
  age: 20,
  course: "Computer Science",
  isActive: true,
};

const student2: Student = {
  id: 2,
  name: "Chidi Eze",
  age: 22,
  course: "Software Engineering",
  isActive: false,
};

// Instructor Interface
interface Instructor {
  name: string;
  cohort: number;
  subjects: string[];
}

// Function
function introduceInstructor(instructor: Instructor): string {
  return `${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")}`;
}

// Example
const instructor: Instructor = {
  name: "Stanley",
  cohort: 8,
  subjects: ["HTML", "CSS", "JavaScript"],
};

console.log(introduceInstructor(instructor));

let names: string[] = ["Ada", "Bola", "Chidi"];
let scoress: number[] = [78, 90, 55, 88];

// Union Type Function
function formatId(id: string | number): string {
  return String(id);
}

console.log(formatId(42)); // "42"
console.log(formatId("abc")); // "abc"
