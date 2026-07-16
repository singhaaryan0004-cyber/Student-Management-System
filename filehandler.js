const fs = require("fs");

function readStudents() {
  const data = fs.readFileSync("student.json", "utf8");
  return JSON.parse(data);
}

function saveStudents(students) {
  fs.writeFileSync("student.json", JSON.stringify(students, null, 2));
}

module.exports = {
  readStudents,
  saveStudents,
};
