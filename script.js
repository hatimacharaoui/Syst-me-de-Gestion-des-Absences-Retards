fetch("sidebar.html").then(result => result.text())
.then(data => document.querySelector(".sidebar")
.innerHTML = data);


let students = [];

const absenceTable = document.getElementById("absenceTable");
const retardTable = document.getElementById("retardTable");
const absenceRate = document.getElementById("absence");
const lateRate = document.getElementById("retard");
const presenceRate = document.getElementById("presence");
const mois = 30;


if (localStorage.getItem("students")) {
students = JSON.parse(localStorage.getItem("students"));
} else { students = []; }


function updateStats() {
let totalAbsences = 0;
let totalRetards = 0;

for (const student of students) {
totalAbsences += student.absences;
totalRetards += student.retards;
}

let totalStudents = students.length;
if (totalStudents === 0) {
totalStudents = 1;
}

absenceRate.textContent = ((totalAbsences / (totalStudents * mois)) * 100).toFixed(1) + "%";
lateRate.textContent = ((totalRetards / (totalStudents * mois)) * 100).toFixed(1) + "%";
presenceRate.textContent = (100 - ((totalAbsences + totalRetards) / (totalStudents * mois) * 100)).toFixed(1) + "%";
}


function showTopAbsences() {
absenceTable.innerHTML = "";
let sorted = [...students].sort((a, b) => b.absences - a.absences);
for (let i = 0; i < sorted.length && i < 3; i++) {
absenceTable.innerHTML += `
<tr>
    <td>${i + 1}</td>
    <td>${sorted[i].nom}  -  Groupe ${sorted[i].groupe}</td>
    <td>${sorted[i].absences}</td>
</tr>`;
}
}

function showTopRetards() {
retardTable.innerHTML = "";
let sorted = [...students].sort((a, b) => b.retards - a.retards);
for (let i = 0; i < sorted.length && i < 3; i++) {
retardTable.innerHTML += `
<tr>
    <td>${i + 1}</td>
    <td>${sorted[i].nom}  -  Groupe ${sorted[i].groupe}</td>
    <td>${sorted[i].retards}</td>
</tr>`;
}
}

function resetData() {
localStorage.removeItem("students");
students = [];
render();
}

function render() {
  updateStats();
  showTopAbsences();
  showTopRetards();
}


render();
