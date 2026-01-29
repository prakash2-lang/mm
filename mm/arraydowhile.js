//DO-WHILE LOOP – 5 ARRAY PROGRAMS (Using Function)
//1. Create array 1–5
function arrayDo1() {
    let arr = [];
    let i = 1;
    do {
        arr.push(i);
        i++;
    } while (i <= 5);
    return arr;
}
console.log(arrayDo1());

//2. Create even numbers array
function arrayDo2() {
    let arr = [];
    let i = 2;
    do {
        arr.push(i);
        i += 2;
    } while (i <= 10);
    return arr;
}
console.log(arrayDo2());

//3. Create multiples of 3
function arrayDo3() {
    let arr = [];
    let i = 1;
    do {
        arr.push(i * 3);
        i++;
    } while (i <= 5);
    return arr;
}
console.log(arrayDo3());

//4. Copy string characters to array
function arrayDo4() {
    let str = "JS";
    let arr = [];
    let i = 0;
    do {
        arr.push(str[i]);
        i++;
    } while (i < str.length);
    return arr;
}
console.log(arrayDo4());

//5. Create array from existing array
function arrayDo5() {
    let a = [1, 2, 3];
    let b = [];
    let i = 0;
    do {
        b.push(a[i]);
        i++;
    } while (i < a.length);
    return b;
}
console.log(arrayDo5());