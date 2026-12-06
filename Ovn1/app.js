import { createEmployee } from "./register.mjs";

const form = document.querySelector("#employee-form");
const list = document.querySelector("#employee-list");
const message = document.querySelector("#message");
const employees = [];

form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(form);
  let employee;
  try {
    employee = createEmployee(fields.get("firstName"), fields.get("lastName"), fields.get("currency"), fields.get("salary"));
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("error");
    form.elements.salary.focus();
    return;
  }

  employees.push(employee);
  const row = document.createElement("article");
  row.className = "employee";
  const number = document.createElement("span");
  number.className = "employee-number";
  number.textContent = String(employees.length).padStart(2, "0");
  const name = document.createElement("strong");
  name.className = "employee-name";
  name.textContent = `${employee.firstName} ${employee.lastName}`;
  const salary = document.createElement("span");
  salary.className = "employee-salary";
  salary.textContent = `${employee.currency} ${employee.amount}`;
  row.append(number, name, salary);
  if (employees.length === 1) list.replaceChildren();
  list.append(row);
  document.querySelector("#employee-count").textContent = employees.length;
  document.querySelector("#list-count").textContent = employees.length;
  document.querySelector("#count-label").textContent = employees.length === 1 ? "employee in the register" : "employees in the register";
  message.classList.remove("error");
  message.textContent = "Employee added.";
  form.reset();
  form.elements.firstName.focus();
});
