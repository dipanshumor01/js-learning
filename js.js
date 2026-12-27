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

// const colors = ["Red", "Green", "Blue", "Yellow"];
// const [a,b]=["Red", "Green", "Blue", "Yellow"];
// console.log(a,b)

// console.log("start");
// setTimeout(() => {
//     console.log("processig")
// }, 2000, () => {
//     console.log("completed")
// }, 2000);


const income = {
    salary: [15000],
    freelancing: [3000]
}

const expanses = {
    food: [500],
    shopping: [1000],
    transport: [300]
}

let total_income = 0;
let total_expanse = 0;

for (let i in expanses) {
    for (let amount of expanses[i]) {
        total_expanse += amount
    }
}

for (let i in income) {
    for (let amount of income[i]) {
        total_income += amount
    }
}

let curent_balance = total_income - total_expanse;

console.log("========== TRANSACTION SUMMARY ==========");
console.log("Total Income   : ₹" + total_income);
console.log("Total Expenses : ₹" + total_expanse);
console.log("Current Balance: ₹" + curent_balance);
console.log("==========================================");

let permistion = prompt("Do you want to continue? Yes = y, No = n").toLowerCase().trim();

console.log("User Permission:", permistion);

while (permistion == "y") {

    console.log("\n========== TRANSACTION MENU ==========");
    console.log("1. Add New Expense");
    console.log("2. Add New Income");
    console.log("3. View Current Balance");
    console.log("4. Exit");
    console.log("======================================");

    let contune = prompt("What would you like to do? (1, 2, 3, 4)");

    if (contune == 1) {

        let new_expanses = Number(prompt("Enter your new expense amount:"));

        if (!new_expanses || new_expanses < 0) {
            console.log("❌ Invalid amount! Please enter a valid amount.");
        } else {

            let catagray = prompt("Enter category (food/shopping/transport):").toLowerCase().trim();

            if (!Object.hasOwn(expense, category)) {
                console.log("❌ Invalid category! Please enter a correct category.");
            } else {
                expanses[catagray].push(new_expanses);
                total_expanse += new_expanses;

                console.log("✅ Expense added successfully!");
                console.log("Updated Total Expenses: ₹" + total_expanse);
            }
        }

    } else if (contune == 2) {

        let new_income = Number(prompt("Enter your new income amount:"));

        if (!new_income || new_income < 0) {
            console.log("❌ Invalid amount! Please enter a valid amount.");
        } else {

            let catagray = prompt("Enter category (salary/freelancing):").toLowerCase().trim();

            if (!Object.hasOwn(income, category)) {
                console.log("❌ Invalid category! Please enter a correct category.");
            } else {
                income[catagray].push(new_income);
                total_income += new_income;

                console.log("✅ Income added successfully!");
                console.log("Updated Total Income: ₹" + total_income);
            }
        }

    } else if (contune == 3) {

        let n_curent_balance = total_income - total_expanse;

        console.log("========== BALANCE DETAILS ==========");
        console.log("Total Income   : ₹" + total_income);
        console.log("Total Expenses : ₹" + total_expanse);
        console.log("Current Balance: ₹" + n_curent_balance);
        console.log("=====================================");

    } else if (contune == 4) {

        console.log("Thank you for using the Transaction Management System!");

        break;

    } else {
        console.log("❌ Invalid choice! Please select 1, 2, 3, or 4.");
    }

    console.log("Current User Permission:", permistion);
}
