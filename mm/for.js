//FOR LOOPING CONDITIONS – 7 PROGRAMS

//1. Print numbers from 1 to 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

//2. Print even numbers from 1 to 10
for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}

//3. Print odd numbers from 1 to 10
for (let i = 1; i <= 10; i += 2) {
    console.log(i);
}

//4. Print numbers in reverse order (5 to 1)
for (let i = 5; i >= 1; i--) {
    console.log(i);
}

//5. Find sum of numbers from 1 to 5
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum = sum + i;
}
console.log(sum);

//6. Print multiplication table of 5
let n = 5;
for (let i = 1; i <= 10; i++) {
    console.log(n + " x " + i + " = " + (n * i));
}

//7. Print square of numbers from 1 to 5
for (let i = 1; i <= 5; i++) {
    console.log(i * i);
}
