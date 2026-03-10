//1 FUNTIONS

//1

function greetUser(name) {
    console.log("Welcome to Stackly, " + name);
}

let name = prompt("Enter your name:");
greetUser(name);

//2

let basic = Number(prompt("Enter Basic Salary:"));
let bonus = Number(prompt("Enter Bonus:"));

function calculateSalary(basic, bonus) {
    return basic + bonus;
}

let totalSalary = calculateSalary(basic, bonus);
console.log("Total Salary: " + totalSalary);

//3

let num = Number(prompt("Enter a number"));

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(checkEvenOdd(num));
//4

let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));
let c = Number(prompt("Enter third number"));

function findMax(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } 
    else if (b >= a && b >= c) {
        return b;
    } 
    else {
        return c;
    }
}

console.log("Largest number:", findMax(a, b, c));

//5

let price = Number(prompt("Enter the price"));

function calculateGST(price) {
    return price + (price * 0.18);
}

console.log("Total Price with GST:", calculateGST(price));

//6

let username = prompt("Enter Username");
let password = prompt("Enter Password");

function login(username, password) {
    if (username === "admin" && password === "1234") {
        return "Login Successful";
    } else {
        return "Invalid Username or Password";
    }
}

console.log(login(username, password));

//2 DEFAULT PARAMETERS

//1

function createEmployee(name, role = "Trainee") {
    console.log("Employee Name:", name);
    console.log("Employee Role:", role);
}

createEmployee("Chandana", "Associate software engineer");
createEmployee("Ravi");

//2

function calculateDiscount(price, discount = 10) {
    let finalPrice = price - (price * discount / 100);
    return finalPrice;
}

console.log(calculateDiscount(1000)); 
console.log(calculateDiscount(1000, 20));

//3

function orderFood(item, quantity = 1) {
    console.log("Order placed: " + quantity + " " + item);
}

let item = prompt("Enter food item:");
let quantity = parseInt(prompt("Enter quantity:"));

orderFood(item, quantity);

//3 SCOPE

//1
let company = "Stackly";   

function showCompany() {
    console.log("Company:", company);  
}

showCompany();

//2

if (true) {
    var x = 10;
    let y = 20;
    const z = 30;

    console.log("Inside block:");
    console.log(x);
    console.log(y);
    console.log(z);
}

console.log("Outside block:");
console.log(x);   // works
// console.log(y); // Error
// console.log(z); // Error

//3
function show() {
    let message = "Hello Stackly";
    console.log(message);   // accessible inside function
}

show();

// console.log(message); 


//4 HOIESTING

//1

console.log(a1); 

var a1 = 10;

console.log(a1);

//2
console.log(myname1);  //Error: Cannot access 'myname1' before initialization

let myname1 = "Chandana";
console.log(myname1);


//3
greet();   

function greet() {
    console.log("Hello from function");
}

//FUNCTION TYPES

//1

function showMessage() {
    console.log("Named Function Example");
}

showMessage();

//2

let multiply = function (a, b) {
    return a * b;
}
console.log(multiply(5, 3));

//3

let square = (num) => {
    return num * num;
}
console.log(square(5));

//CALL BACK AND HIGHER ORDER FUNCTIons

//1

 function processData(callback) {
    callback();
}
processData(function () {
    console.log("Hello");
});

processData(() => {
    console.log("Hi");
});

//2

function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}
console.log(calculate(10, 5, add));


// 3  
function calculate1(a, b, callback) {
    let result = a + b;
    console.log("Calculation result:", result);
    callback();
}

function taskCompleted() {
    console.log("Task Completed");
}
 calculate(10, 5, taskCompleted);



// 4 
function getUserData(callback) {
let user = {
    name: "John",
    age: 25,
    city: "New York"
};
    callback(user);
}
function displayUser(user) {
    console.log("Name:", user.name);
    console.log("Age:", user.age);
    console.log("City:", user.city);
}

getUserData(displayUser);

//CURRYING

//1

function add(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        }
    }
}

let result = add(2)(3)(4);
console.log(result);

//2

function multiply(a) {
    return function(b) {
        return function(c) {
            return a * b * c;
        }
    }
}

let result1 = multiply(2)(3)(4);
console.log(result);

//IIFE

//1

(function () {
    console.log("Website Loaded");
})();

//2

 (function (price, discount) {
    let finalPrice = price - (price * discount / 100);
    console.log(`Product Price: ₹${price},Discount: ${discount}%,final price: ₹${finalPrice}`);
})(1000, 10);


//GENERATOR FUNCTION

//1

function* coupons(){
yield "DISCOUNT10";
yield "SAVE20";
yield "OFFER30";
}

let gen=coupons();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);


//2

function* motivation(){
yield "Keep Coding!";
yield "Never Give Up!";
yield "You Can Do It!";
}

let msg=motivation();
console.log(msg.next().value);
console.log(msg.next().value);
console.log(msg.next().value);

//10 SPREAD OPERATOR

//1

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let mergedArray = [...arr1, ...arr2];
console.log(mergedArray);

//2

let originalArray = [10, 20, 30];
let clonedArray = [...originalArray];
console.log("Original:", originalArray);
console.log("Cloned:", clonedArray);

//3

let obj1 = { name: 'chandana' };
let obj2 = { role: 'training' };
let merged = { ...obj1, ...obj2 };
console.log(merged);

//11 REST OPERATOR

//1

function sumAll(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum = sum + num;
    }

    return sum;
}

let result3 = sumAll(10, 20, 30, 40);
console.log("Total Sum =", result);

//2

function printArgs(first, ...rest) {
    console.log("First argument:", first);
    console.log("Rest arguments:", rest);
}
printArgs(10, 20, 30, 40, 50);

//3

function calculateTotal(...prices) {
    let total=0;
    for (let price of prices) {
        total += price;
    }
     return total;
}
console.log("Total bill: " + calculateTotal(100, 200, 150));

//DESTRUCTURING

//1

let arr = [10, 20, 30, 40];

let [a1, b1, c1, d1] = arr;

console.log(a1);
console.log(b1);
console.log(c1);
console.log(d1);

//2

let employee = {
    name1: "Naveen",
    role: "Developer",
    salary: 40000
};

let {name1, role, salary} = employee;

console.log(name1);
console.log(role);
console.log(salary);

//3

let array = [10, 20, 30, 40, 50];
let [first, ...rest] = array;
let last = rest.pop();

console.log("First:", first);
console.log("Last:", last);


//4

 let ar = [1, 2, [3, 4]];
let [e, f, [g, h]] = ar;

console.log(e); 
console.log(f); 
console.log(g); 
console.log(h)

//ARRAY MANIPULATION

//1

let arr3 = [1, 2, 3, 4, 5];
console.log("Original array:", arr3);
arr3.push(6);
console.log("After push:", arr3);
arr3.pop();
console.log("After pop:", arr3);
arr3.shift();
console.log("After shift:", arr3);
arr3.unshift(1);
console.log("After unshift:", arr3);

//2

let arr4 = [1, 2, 3, 40, 50, 6];
arr4.splice(3, 2, 4, 5);

console.log(arr4); 
