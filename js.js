// function count (arr){
//     return arr.reduce((a,b)=>{
//         a[b]=(a[b] || 0)+1;
//         return a
//     },{})
// }
// let array=[1,2,2,3,4,4]
// let nedob=count(array)
// console.log(nedob)

// console.log("hello world")

// let detale = {
//     name : "sahil",
//     age : 21,
//     course : "ai",
//     skill : ["1","2","3"]
// };
// console.log(detale.name);
// console.log(detale.skill[1]);

// const employee = {
//     name: "Rahul",
//     salary: 25000,
//     department: "IT"
// };
// employee.salary = 35000;
// employee.city= "gohana";

// console.log(employee.name, employee.salary,employee.city)


// const fruits = ["Apple", "Banana", "Mango", "Orange"];
 
// fruits.push("orangae")

// fruits.pop()
 
// let fruits_lang = fruits.length

// const numbers = [2, 4, 6, 8, 10];

// let new_array =numbers.map((a)=>{
//     return a * 2;
// })
// console.log(new_array)

// const numbers = [12, 45, 67, 23, 89, 90, 34];

// let new_array =numbers.filter((a)=>{
//     return a>50;
// })
// console.log(new_array)

// const students = [
//     { name: "Aman", marks: 80 },
//     { name: "Rahul", marks: 45 },
//     { name: "Priya", marks: 90 },
//     { name: "Karan", marks: 35 },
//     { name: "Neha", marks: 70 }
// ];

// let new_array= students.map((s)=>{
//     return s.marks>=40;
// })
// let news_array= students.filter((s)=>{
//     return s.name;
    
// })
// let newaa_array= students.reduce((s)=>{
//     let sum = 0
//     return "sum of marks", s.marks+sum
// })

const colors = ["Red", "Green", "Blue", "Yellow"];
const [a,b]=[["Red", "Green"], ["Blue", "Yellow"]];
console.log(a[1],b)