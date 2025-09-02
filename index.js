//Assignment 7

// Q1. Find the number of digits 
// Take a number from the user and print the count of digits in that number. 
//Sol.
function Find_Digits(N) {
    let count = 0;
    if (N === 0) return 1;
    while(N > 0) {
    N = Math.floor(N/10);
    count++;
    }
    return count;
}
console.log(Find_Digits(12345));

//OR
function Find_Digits(N) {
    return N.toString().length;
}
console.log(Find_Digits(1357836523));

//Q2. Find the Fives. 
//Among all the digits from 0−9, PrepBuddy likes number 5. He has a number and wants you to find out the number of times 5 occurred in the given number. 
//Sol.
function Find_Five(N) {
    let str = N.toString();
    let count = 0;

    for (let i = 0; i < str.length; i++) {
    if (str[i] === '5'){
        count++
      }
    }
    return count++;
}
console.log(Find_Five(125345675875095555));

//Q3. Find Sum 
//You are given an integer N, and your task is to find the sum of all the even integers starting from 11 upto N (N inclusive).
//Sol
function findSum(N) {
    let sum = 0;

    for (let i = 11; i <= N; i++) {
        if(i % 2 === 0) {
            sum += i;        
        }
    }
    return sum;
}
console.log(findSum(20));

//Q4 Find the sum of the digits of a given number. 
//Write a program that takes a number from the user and get the sum of the digits present in the number. 
//Sol
function Number_Sum(N) {
    let str = N.toString();
    let sum = 0;

    for(let i = 0; i < str.length; i++) {
        sum += parseInt(str[i]);
    }
    return sum;
}
console.log(Number_Sum(1890));

//Q5 Print the Odds. 
//Write a program which takes a number from user and print all odd numbers in between 2 and N, but print 2 first. 
//Sol
function Print_Odd(N) {
    let result = "2";
    for(let i = 3; i<= N; i++) {
        if(i % 2 !== 0) {
            result += " "+ i;
        }
    }
    return result;
}
console.log(Print_Odd(40));

//Q6 Print the Pattern. 
//Write a program which ask user for no of lines and print a pattern using an asterik.
//Sol
function Print_pattern(N) {
    let pattern = "";
    for (let i = 1; i <= N; i++) {
        pattern += "*".repeat(i) + "\n";
    }
    return pattern;
}
console.log(Print_pattern(10));

// Q7 Check whether a Number is a prime or not. 
// Write a program which takes a number from user and check whether number is prime number or not a prime number.
//Sol
function Prime_Check(N) {
    if(N <= 1) return "NO";

    for (let i = 2; i <= Math.sqrt(N); i++) {
        if(N % i === 0) {
            return "NO";
        }
    }
    return "YES";
}
console.log(Prime_Check(11));

// Q8 Print Numbers 
// You are given an integer N, and your task is to print all the integers starting from 11 till N (N inclusive).
//Sol
function printNumbers(N) {
    for(let i = 11; i <= N; i++) {
        console.log(i);
    }
}
printNumbers(15);

//Q9 Print the Table 
// Write a program which takes a number from user and print the table.
//Sol.
function Print_Table(N) {
    for (let i = 1; i <= 10; i++) {
        console.log(N*1);
    }
}
Print_Table(9);

//OR
let N = 18;
for (let i =1; i <= 10; i++){
    console.log(N + "*" + i + "=" + (N*i));
}