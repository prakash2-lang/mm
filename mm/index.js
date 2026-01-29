console.log("welcome to javascript");

let a;
let b;
let c = a + b;
a = 100;
b = 200;
console.log(typeof(c));
console.log(c, "the sum of the c variable");
console.log(typeof(c));

let name = "random";
console.log(name);
console.log(typeof(name));

x = 5;
y = 6;
z = x + y;
console.log(z, x, y);
console.log(typeof(z), typeof(x), typeof(y));
console.log(`here i am going to display the name called ${name}`);
let person = "John Doe", carName = "Volvo", price = 200;
console.log(person);
person = "random";
console.log(person);
const hi = "hi";
console.log(hi);

var lol = 'lol';
console.log(lol);
lol = 'laugh';
console.log(lol);
let num1 = 15;
let num2 = 25;

console.log("num1 > num2:", num1 > num2);
console.log("num2 > num1:", num2 > num1);

console.log("num1 < num2:", num1 < num2);
console.log("num2 < num1:", num2 < num1);

console.log("num1 == num2:", num1 == num2);
console.log("num1 == 15:", num1 == 15);

console.log("num1 === 15:", num1 === 15);
console.log("num1 === '15':", num1 === '15');

console.log("num1 >= num2:", num1 >= num2);
console.log("num2 >= num1:", num2 >= num1);

console.log("num1 <= num2:", num1 <= num2);
console.log("num2 <= num1:", num2 <= num1);

console.log("num1 != num2:", num1 != num2);
console.log("num1 !== '15':", num1 !== '15');

let m ="5"+3+2;
console.log(typeof(m))
console.log(m)
let n = 2+3+"5";
console.log(typeof(n))
console.log(n)

let info;
console.log(info);
console.log(typeof(info)); 

let w =" ";
console.log(w);
console.log(typeof(w)); 

let text1 ="hi"
let text2 ="hello"
console.log(text1+text2);


let text3 ="hi"
let text4 ="hello"
console.log(text3+" "+text4);

let info1="good morning"
info1="have a good day"
console.log(info1);

let age = 18;
let text = "You can Not drive";
if (age >= 18) {
  text = "You can drive";
}
  console.log(text);

let Age = 16;
 country = "USA";
 text= "You can Not drive";
if (country == "USA" && Age >= 18){
     text= "You can drive";
}
  console.log(text);

let u = 10;
let i = 5;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition:", u + i);
        break;
    case "-":
        console.log("Subtraction:", u - i);
        break;
    case "*":
        console.log("Multiplication:", u * i);
        break;
    case "/":
        console.log("Division:", u / i);
        break;
    default:
        console.log("Invalid operator");
}

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number");
}

let grade = "A";

switch (grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Very Good");
        break;
    case "C":
        console.log("Good");
        break;
    case "D":
        console.log("Pass");
        break;
    case "F":
        console.log("Fail");
        break;
    default:
        console.log("Invalid grade");
}

let menu = 2;

switch (menu) {
    case 1:
        console.log("Pizza ordered");
        break;
    case 2:
        console.log("Burger ordered");
        break;
    case 3:
        console.log("Pasta ordered");
        break;
    case 4:
        console.log("Sandwich ordered");
        break;
    default:
        console.log("Item not available");
}

for (let i = 0; i <= 5; i ++) {
    console.log(i);
}

let p = 2;
while (p <= 5) {
    console.log(p);
    p += 2;
}

let l = 2;
do {
    console.log(l);
    l += 2;
} while (l <= 10);

let v = 0;
while (v < 10) {
  text += "The number is " + v + "<br>";
  v++;
}

num5="1000";
num6=100;
console.log(num5+num6)
console.log(num5-num6)
console.log(num5*num6)
console.log(num5/num6)
console.log(typeof(num5%num6))

// Constructor Function for Person objects
function Person(first, last, age, eye) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eye;
}
console.log(typeof(Person));
//console.log(Person);
//console.log(Person());
//console.log(Person("John", "Doe", 50, "blue"));
// Create a Person object
const myFather = new Person("John", "Doe", 50, "blue");
console.log(typeof(myFather));