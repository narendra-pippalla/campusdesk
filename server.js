const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [
  { id: 1, name: "Rahul Sharma", rollNo: "CSE101", course: "CSE", year: "2nd Year", email: "rahul@example.com" },
  { id: 2, name: "Priya Reddy", rollNo: "CSE102", course: "CSE", year: "2nd Year", email: "priya@example.com" },
  { id: 3, name: "Arjun Kumar", rollNo: "CSE103", course: "CSE", year: "1st Year", email: "arjun@example.com" }
];
let nextId = 4;

app.get("/api/students", (req, res) => res.json(students));

app.get("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

app.post("/api/students", (req, res) => {
  const { name, rollNo, course, year, email } = req.body;
  if (![name, rollNo, course].every(v => typeof v === "string" && v.trim())) {
    return res.status(400).json({ message: "Name, roll number and course are required" });
  }
  if (students.some(s => s.rollNo.toLowerCase() === rollNo.trim().toLowerCase())) {
    return res.status(409).json({ message: "Roll number already exists" });
  }
  const student = {
    id: nextId++, name: name.trim(), rollNo: rollNo.trim(),
    course: course.trim(), year: (year || "1st Year").trim(),
    email: (email || "").trim()
  };
  students.push(student);
  res.status(201).json({ message: "Student added successfully", student });
});

app.put("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  const { name, rollNo, course, year, email } = req.body;
  if (rollNo && students.some(s => s.id !== student.id && s.rollNo.toLowerCase() === rollNo.trim().toLowerCase())) {
    return res.status(409).json({ message: "Roll number already exists" });
  }
  for (const key of ["name", "rollNo", "course", "year", "email"]) {
    if (typeof req.body[key] === "string") student[key] = req.body[key].trim();
  }
  res.json({ message: "Student updated successfully", student });
});

app.delete("/api/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Student not found" });
  const [student] = students.splice(index, 1);
  res.json({ message: "Student deleted successfully", student });
});

app.listen(PORT, () => console.log(`Student Management System running on port ${PORT}`));
