const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/college")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Student = mongoose.model("Student", {
    usn: String,
    name: String,
    branch: String,
    sem: Number,
    age: Number,
    year: Number
});

// Add Student
app.post("/addStudent", async (req, res) => {
    const student = await Student.create(req.body);
    res.json(student);
});

// Get Students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});