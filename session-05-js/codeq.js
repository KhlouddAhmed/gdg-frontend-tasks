//Coding questions

//1-
// let str = "123";
// console.log(Number(str) + 7);


//2-
// function check(value) {
//   if (!value) {
//     return "Invalid";
//   }
//   return value;
// }
// console.log(check(0));


//3-
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   console.log(i);
// }


//4-
// let numbers = [1, 2, 3, 4, 5];
// let evens = numbers.filter((n) => n % 2 === 0);
// console.log(evens);


//5-
// let words = ["a", "ab", "abc"];
// let lengths = words.map((w) => w.length);
// console.log(lengths);

//6-
// function checkDivisible(n) {
//   if (n % 3 === 0 && n % 5 === 0) {
//     return "Divisible by both";
//   }
//   return "Not divisible by both";
// }
// console.log(checkDivisible(15));


//7-
// const square = (n) => n * n;
// console.log(square(5));


//8-
// function sum(...nums) {
//   let total = 0;
//   for (let i = 0; i < nums.length; i++) {
//     total += nums[i];
//   }
//   return total;
// }
// console.log(sum(1, 2, 3, 4, 5));

//9-
// function findLargest(arr) {
//   let largest = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       largest = arr[i];
//     }
//   }
//   return largest;
// }
// console.log(findLargest([1, 3, 7, 2, 4]));


//10-
// function splitWords(str) {
//   return str.split(" ");
// }
// console.log(splitWords("The quick brown fox"));