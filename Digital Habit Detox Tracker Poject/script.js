/************************************************
 * DIGITAL HABIT DETOX TRACKER - SCRIPT.JS
 * Concepts used:
 * - DOM Manipulation
 * - Event Handling (form submit)
 * - Input Validation
 * - Functions & Conditional Logic
 * - Arrays & Objects
 ************************************************/

// Array to store all digital habits
let habits = [];

// DOM element references
const habitForm = document.getElementById("habitForm");
const habitName = document.getElementById("habitName");
const hoursSpent = document.getElementById("hoursSpent");
const goalHours = document.getElementById("goalHours");
const habitList = document.getElementById("habitList");
const message = document.getElementById("message");

// Handle form submission
habitForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload
    addHabit();
});

/**
 * Function to add a new habit
 * Performs validation before storing data
 */
function addHabit() {
    message.textContent = "";

    // Validation: all fields required
    if (!habitName.value || !hoursSpent.value || !goalHours.value) {
        message.textContent = "All fields are required!";
        return;
    }

    // Validation: habit name length
    if (habitName.value.length < 3) {
        message.textContent = "Habit name must be at least 3 characters.";
        return;
    }

    // Convert input values to numbers
    const spent = Number(hoursSpent.value);
    const goal = Number(goalHours.value);

    // Validation: negative values
    if (spent < 0 || goal < 0) {
        message.textContent = "Hours cannot be negative!";
        return;
    }

    // Validation: realistic daily hours
    if (spent > 24 || goal > 24) {
        message.textContent = "Hours cannot exceed 24 per day!";
        return;
    }

    // Validation: logical goal
    if (goal > spent) {
        message.textContent = "Goal hours must be less than or equal to spent hours!";
        return;
    }

    // Store habit as object in array
    habits.push({
        name: habitName.value,
        spent: spent,
        goal: goal
    });

    // Clear input fields after submission
    habitName.value = "";
    hoursSpent.value = "";
    goalHours.value = "";

    // Update habits list dynamically
    displayHabits();
}

/**
 * Function to display habits dynamically
 */
function displayHabits() {
    habitList.innerHTML = "";

    habits.forEach((habit, index) => {
        let status, color;

        // Determine habit status using conditional logic
        if (habit.spent <= habit.goal) {
            status = "Good control 👍";
            color = "#28a745";
        } else if (habit.spent <= habit.goal + 2) {
            status = "Warning ⚠️ Reduce usage";
            color = "#f0ad4e";
        } else {
            status = "Danger 🚨 Detox needed";
            color = "#d9534f";
        }

        // Create list item element
        const li = document.createElement("li");
        li.className = "habit-item";

        li.innerHTML = `
            <div>
                <span>${habit.name}</span><br>
                <small>Spent: ${habit.spent}h | Goal: ${habit.goal}h</small><br>
                <strong style="color:${color}">${status}</strong>
            </div>
            <button class="delete-btn" onclick="deleteHabit(${index})">
                Delete
            </button>
        `;

        habitList.appendChild(li);
    });
}

/**
 * Function to delete a habit
 */
function deleteHabit(index) {
    habits.splice(index, 1); // Remove habit from array
    displayHabits(); // Refresh UI
}