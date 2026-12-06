import { createEmployee } from "./register.mjs";

const output = document.querySelector("#output");
const screen = document.querySelector("#screen");
const form = document.querySelector("#console-form");
const input = document.querySelector("#console-input");
const label = document.querySelector("#input-label");
const error = document.querySelector("#error");
const employees = [];
let step = 0;
let values = [];

const prompts = [
  "Firstname:",
  "Lastname:",
  "Choose a currency for the salary:\n- SEK for swedish crowns\n- USD for United States dollars, etc.",
  "Enter the salary per month:"
];
const labels = ["Firstname", "Lastname", "Currency", "Monthly salary"];

function write(text) {
  const line = document.createElement("div");
  line.textContent = text;
  output.append(line);
}

function prompt() {
  write(prompts[step]);
  label.textContent = labels[step];
  input.inputMode = step === 3 ? "numeric" : "text";
  input.value = "";
  screen.scrollTop = screen.scrollHeight;
  input.focus();
}

function startEmployee() {
  write("\nAdd an employee and the salary in the following steps\n-----------------------------------------------------\n\n(Press the key Enter after each step)\n");
  prompt();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const value = input.value;
  let employee;
  if (step === 3) {
    try {
      employee = createEmployee(values[0], values[1], values[2], value);
    } catch (validationError) {
      error.textContent = validationError.message;
      input.focus();
      return;
    }
  }
  error.textContent = "";
  write(`> ${value}\n`);
  if (step < 3) {
    values.push(value);
    step++;
    prompt();
    return;
  }

  employees.push(employee);
  write(`Employee added.\nName: ${employee.firstName} ${employee.lastName}\nSalary: ${employee.currency} ${employee.amount}\n\nList of Employees\n******************`);
  for (const [index, item] of employees.entries()) {
    write(`${index + 1}. ${item.firstName} ${item.lastName}\n${item.currency} ${item.amount}`);
  }
  write("=================\n");
  values = [];
  step = 0;
  startEmployee();
});

startEmployee();
