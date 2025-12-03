const studentNameInput = document.getElementById("studentName");
const matricNumberInput = document.getElementById("matricNumber");
const presentBtn = document.getElementById("presentBtn");
const absentBtn = document.getElementById("absentBtn");
const attendanceTable = document
  .getElementById("attendanceTable")
  .getElementsByTagName("tbody")[0];

let students = [];

// Function to add student to table
function addStudent(name, matric, status) {
  if (!name || !matric)
    return alert("Please enter both name and matric number.");

  // Check if student already exists
  const exists = students.some(
    (s) => s.matric.toLowerCase() === matric.toLowerCase()
  );
  if (exists)
    return alert("Student with this matric number already marked attendance.");

  const student = { name: name, matric: matric, status: status };
  students.push(student);
  renderTable();

  // Clear inputs
  studentNameInput.value = "";
  matricNumberInput.value = "";
}

// Event listeners
presentBtn.addEventListener("click", () => {
  addStudent(
    studentNameInput.value.trim(),
    matricNumberInput.value.trim(),
    "Present"
  );
});

absentBtn.addEventListener("click", () => {
  addStudent(
    studentNameInput.value.trim(),
    matricNumberInput.value.trim(),
    "Absent"
  );
});

// Render table
function renderTable() {
  attendanceTable.innerHTML = "";
  students.forEach((student, index) => {
    const row = attendanceTable.insertRow();

    const cellIndex = row.insertCell(0);
    const cellName = row.insertCell(1);
    const cellMatric = row.insertCell(2);
    const cellStatus = row.insertCell(3);
    const cellActions = row.insertCell(4);

    cellIndex.textContent = index + 1;
    cellName.textContent = student.name;
    cellMatric.textContent = student.matric;
    cellStatus.textContent = student.status;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      students.splice(index, 1);
      renderTable();
    });

    cellActions.appendChild(deleteBtn);
  });
}
