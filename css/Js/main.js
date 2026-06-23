const square = n => n * n;

const greet = name => `Hello ${name}!`;

const multiply = (a, b) => a * b;

console.log(square(4));
console.log(greet('Sherif'));
console.log(multiply(2, 3));

const getFullName = (firstName, lastName) => `${firstName} ${lastName}`;
console.log(getFullName("Abdulazeez", "Sherif"));
// OBJECCT DESTRUCTURING
const student = { name: "Amaka", age: 22, course: "Frontend Development", city: "Abuja" }

const { name, course } = student;
console.log(name);
console.log(course);

const { age: studentAge } = student;
console.log(studentAge);

// ARRAY DESTRUCTURING
const scores = [88, 72, 95, 60, 45]
const [firstScore, secondScore,] = scores;
console.log(secondScore);

const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];

const userProfile = {
    username: "coder_ade",
    email: "ade@example.com"
};

// Combine the arrays using the spread operator
const fullStack = [...frontend, ...backend];

console.log(fullStack);

// Create a new object with an updated email
const updatedProfile = {
    ...userProfile,
    email: "newemail@mudrash.com"
};

// Prove the original object is unchanged
console.log("Original:", userProfile);
console.log("Updated:", updatedProfile);


// const name = "Fatima";
// const age = 24;
// const intro = `My name is ${name} and I'm ${age} years old.`;
// console.log(intro);

const width = 8;
const height = 5;
const areaOfRectangle = `${width * height}`;
console.log(areaOfRectangle);

const products = [
    { name: "Laptop", price: 450000, inStock: true },
    { name: "Mouse", price: 8000, inStock: true },
    { name: "Monitor", price: 120000, inStock: false },
    { name: "Keyboard", price: 15000, inStock: true },
]

const productNames = products.map(product => product.name)
console.log(productNames);

const inStockProduct = products.filter(product => product.inStock)
console.log(inStockProduct);

const inStockNamesUppercase = products
    .filter(product => product.inStock)
    .map(product => product.name.toUpperCase());
console.log(inStockNamesUppercase);

const role = "editor";
const cartItems = 0;

// Ternary for role access
const access =
    role === "admin"
        ? "Full Access"
        : role === "editor"
            ? "Edit Access"
            : role === "viewer"
                ? "Read Only"
                : "No Access";

console.log(access);



