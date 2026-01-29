const arr=[];
const arr1=[1,2,3,4,5];
console.log(typeof(arr1));
console.log(arr1[0]);
console.log(arr1[1]);
console.log(arr1[2]);
console.log(arr1[3]);
console.log(arr1[4]);

arr1.push(8);
console.log(arr1);

arr1.shift();
console.log(arr1);

arr1.unshift(9);
console.log(arr1);

arr1.pop();
console.log(arr1);

arr1[0]=4;
console.log(arr1);

console.log(Array.isArray(arr1));

arr2 = [[1,2],[3,4],[5,6]];
console.log(arr2.flat());
console.log(typeof(arr2));

console.log(arr2[0]);
console.log(arr2[0[0]]);
