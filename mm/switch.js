//SWITCH STATEMENT – 7 PROGRAMS
//1. Day name
let d = 1;
switch (d) {
    case 1: console.log("Monday"); break;
    case 2: console.log("Tuesday"); break;
    default: console.log("Invalid");
}

//2. Calculator
let a=5, b=3, op="+";
switch (op) {
    case "+": console.log(a+b); break;
    case "-": console.log(a-b); break;
}

//3. Month
let m = 3;
switch (m) {
    case 1: console.log("Jan"); break;
    case 3: console.log("Mar"); break;
}

//4. Grade
let g = "A";
switch (g) {
    case "A": console.log("Excellent"); break;
    case "B": console.log("Good"); break;
}

//5. Traffic signal
let s = "red";
switch (s) {
    case "red": console.log("Stop"); break;
    case "green": console.log("Go"); break;
}

//6. User role
let role = "admin";
switch (role) {
    case "admin": console.log("Full access"); break;
    default: console.log("Limited access");
}

//7. Number word
let n = 2;
switch (n) {
    case 1: console.log("One"); break;
    case 2: console.log("Two"); break;
}
