"use strict";

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }
  describe() {
    return `${this.name} — Department: ${this.department}`;
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = Number(teamSize);
  }
  describe() {
    return `${super.describe()} — Manages a team of ${this.teamSize}`;
  }
}

class Company {
  constructor(name) {
    this.name = name;
    this.employees = [];
  }
  addEmployee(employee) {
    if (!(employee instanceof Employee)) {
      throw new TypeError("addEmployee() expects an Employee or subclass instance.");
    }
    this.employees.push(employee);
  }
  listEmployees() {
    const out = document.getElementById("output");
    if (out) out.textContent = "";
    this.employees.forEach((emp, i) => {
      const line = `${i + 1}. ${emp.describe()}`;
      console.log(line);
      if (out) out.textContent += line + "\n";
    });
  }
}

let emile  = new Employee("Emile Smith Rowe", "Carrier");
let leandro = new Employee("Leandro Trossard", "Content creator");
let martin = new Manager("Martin Odegaard", "Captain", 5);
let sasha  = new Manager("Sasha Braus", "Vice Captain", 8);

let ars = new Company("Arsenal FC");
[emile, leandro, martin, sasha].forEach(e => ars.addEmployee(e));

document.addEventListener("DOMContentLoaded", () => {
  ars.listEmployees();
});