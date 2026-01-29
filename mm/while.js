//WHILE LOOPING CONDITIONS – 7 PROGRAMS

//1. Print numbers from 1 to 5
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

//2. Print even numbers from 1 to 10
let a = 2;
while (a <= 10) {
    console.log(a);
    a += 2;
}

//3. Print odd numbers from 1 to 10
let e = 1;
while (e <= 10) {
    console.log(e);
    e += 2;
}

//4. Print numbers in reverse order (5 to 1)
let d = 5;
while (d >= 1) {
    console.log(d);
    d--;
}

//5. Find sum of numbers from 1 to 5
let r = 1, sum = 0;
while (r <= 5) {
    sum = sum + r;
    r++;
}
console.log(sum);

//6. Print multiplication table of 3

let l = 1;
let g = 3;
while (g <= 10) {
    console.log(l + " x " + g + " = " + (l * g));
    g++;
}


//7. Print factorial of a number
let n = 5;
let fact = 1;
let w = 1;
while (i <= n) {
    fact = fact * w;
    w++;
}
console.log(fact);
