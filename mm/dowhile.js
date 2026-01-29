//DO–WHILE LOOPING CONDITIONS – 7 PROGRAMS

//1. Print numbers from 1 to 5
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);

//2. Print even numbers from 1 to 10
let a = 2;
do {
    console.log(a);
    a += 2;
} while (a <= 10);

//3. Print odd numbers from 1 to 10
let s = 1;
do {
    console.log(s);
    s += 2;
} while (s <= 10);

//4. Print numbers in reverse order (5 to 1)
let d = 5;
do {
    console.log(d);
    d--;
} while (d >= 1);

//5. Find sum of numbers from 1 to 5
let x = 1, sum = 0;
do {
    sum = sum + x;
    x++;
} while (x <= 5);

console.log(sum);

//6. Print multiplication table of 4
let e = 1;
let n = 4;
do {
    console.log(n + " v " + e + " = " + (n * e));
    e++;
} while (e <= 10);

//7. Find factorial of a number
let k = 5;
let fact = 1;
let ih = 1;
do {
    fact = fact * k;
    k++;
} while (k <= n);

console.log(fact);



