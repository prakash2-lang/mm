//ELSE-IF LADDER – 7 PROGRAMS
//1. Grade system
let f = 85;
if (f >= 90) console.log("A");
else if (f >= 75) console.log("B");
else if (f >= 50) console.log("C");
else console.log("Fail");

//2. Number comparison
let n = 0;
if (n > 0) console.log("Positive");
else if (n < 0) console.log("Negative");
else console.log("Zero");

//3. Traffic signal
let signal = "yellow";
if (signal === "red") console.log("Stop");
else if (signal === "yellow") console.log("Wait");
else console.log("Go");

//4. Age group
let age = 30;
if (age < 13) console.log("Child");
else if (age < 20) console.log("Teen");
else console.log("Adult");

//5. Marks category
let m = 65;
if (m >= 80) console.log("Distinction");
else if (m >= 60) console.log("First class");
else console.log("Second class");

//6. Day type
let d = "Saturday";
if (d === "Sunday") console.log("Holiday");
else if (d === "Saturday") console.log("Half day");
else console.log("Working day");

//7. Temperature level
let t = 25;
if (t > 35) console.log("Very Hot");
else if (t > 25) console.log("Warm");
else console.log("Cool");
