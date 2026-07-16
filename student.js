const { readStudents, saveStudents } = require("./filehandler");

function addStudent(id, name, age, course) {
  const students = readStudents();

  const exists = students.find((student) => student.id === id);

  if (exists) {
    console.log("❌ Student ID already exists.");
    return;
  }

  const student = {
    id,
    name,
    age,
    course,
  };

  students.push(student);

  saveStudents(students);

  console.log("✅ Student added successfully.");
}

function viewStudents() {
  const students = readStudents();

  if (students.length === 0) {
    console.log("\nNo students found.");
    return;
  }

  console.table(students);
}

function searchStudent(id) {
  const students = readStudents();

  const student = students.find((student) => student.id === id);

  if (!student) {
    console.log("❌ Student not found.");
    return;
  }

  console.table([student]);
}

function updateStudent(id, updatedData) {
  const students = readStudents();

  const index = students.findIndex((student) => student.id === id);

  if (index === -1) {
    console.log("❌ Student not found.");
    return;
  }

  students[index] = {
    ...students[index],
    ...updatedData,
  };

  saveStudents(students);

  console.log("✅ Student updated successfully.");
}

function deleteStudent(id) {
  const students = readStudents();

  const index = students.findIndex((student) => student.id === id);

  if (index === -1) {
    console.log("❌ Student not found.");
    return;
  }

  students.splice(index, 1);

  saveStudents(students);

  console.log("✅ Student deleted successfully.");
}

module.exports = {
  addStudent,
  viewStudents,
  searchStudent,
  updateStudent,
  deleteStudent,
};
