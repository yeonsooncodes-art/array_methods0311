// ARRAY METHODS HOMEWORK – MINI TASK LIST
// ------------------------------------------------------
// GOAL: Manage a small task list using array methods and log changes
//       to the console.

// STEP 1: Create an array called tasks that starts with 3 task strings.
//         Example:
//         "Study JavaScript", "Drink water", "Go for a walk"

let tasks = ["Study JavaScript", "Drink water", "Go for a walk"];
console.log(tasks);

tasks.push("Do the dishes");
console.log("Updated: ", tasks);

tasks.unshift("Go to the postoffice");
console.log("Updated: ", tasks);

let removedTask = tasks.pop();
console.log(removedTask);
console.log(tasks);

let labeledTask = tasks.forEach((task, i) => {
    console.log(`${i + 1}. ${task}`);
});

let longTasks = tasks.filter(task2 => task2.length > 15);
console.log(longTasks);


// STEP 2: Use console.log to show the initial tasks array.

// STEP 3: Use .push() to add a new task to the end,
//         then log the tasks array again.

// STEP 4: Use .unshift() to add a "priority" task at the beginning,
//         then log the tasks array again.

// STEP 5: Use .pop() to remove the last task.
//         Save the removed task in a variable called removedTask.
//         Log a message that shows which task was removed.

// STEP 6: Use .forEach() to log each remaining task with a number,
//         for example:
//         "1. Study JavaScript"
//         "2. Drink water"
//         etc.

// STEP 7: Use .filter() to create a new array called longTasks
//         that only keeps tasks with a length greater than, for example, 15 characters.
//         (task.length > 15)

// STEP 8: Log longTasks to see which tasks were kept.

// ============================================== 

// TASK 4 – FILTER: KEEP ONLY SOME VALUES // 
// ============================================== 
// // STEP 15: Create an array called mixedNumbers with numbers, for example: 
// // [3, 10, 7, 20, 15, 2]. 
// // STEP 16: Use .filter() to create a new array called bigNumbers 
// // that only keeps numbers greater than or equal to 10. 
// // STEP 17: Log bigNumbers. 
// // STEP 18: Use .filter() again to create a new array called evenNumbers 
// // that only keeps numbers that are even (number % 2 === 0). 
// // STEP 19: Log evenNumbers.

let mixedNumbers = [3, 10, 7, 20, 15, 2];
let bigNumbers = mixedNumbers.filter((number) => number >= 10);
console.log(bigNumbers)

let evenNumbers = mixedNumbers.filter((number2) => number2 % 2 === 0);
console.log(evenNumbers);
