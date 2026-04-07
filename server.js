const express = require('express');
const mongoose = require('mongoose');

const Student = require('./models/Student');

const app = express();
app.use(express.json());

// 🔗 Connect to MongoDB (UPDATED - no deprecated options)
mongoose.connect('mongodb://127.0.0.1:27017/placementDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// 🏠 Home Route
app.get('/', (req, res) => {
    res.send("Student Placement API Running");
});


// ➕ Add Student
app.post('/add', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({ message: "Student Added", student });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// 📋 Get All Students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 🔍 Get Placed Students
app.get('/placed', async (req, res) => {
    try {
        const students = await Student.find({ placed: true });
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ✏️ Update Student
app.put('/update/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json({ message: "Updated", student });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// ❌ Delete Student
app.delete('/delete/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted Successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// 🚀 Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});