const express = require('express');
const app = express();

app.use(express.json());


let students = [
    { id: 1, name: "node", age: 18 },
    { id: 2, name: "express", age: 19 },
    { id: 3, name: "javascript", age: 20 }
];


function validateStudent(req, res, next) {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).send("Invalid data");
    }

    next();
}


app.get('/students', (req, res) => {
    res.json(students);
});


app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Student not found");
    }

    res.json(student);
});


app.post('/students', validateStudent, (req, res) => {
    const { name, age } = req.body;

    const newStudent = {
        id: students.length + 1,
        name,
        age
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});


app.put('/students/:id', validateStudent, (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Student not found");
    }

    student.name = req.body.name;
    student.age = req.body.age;

    res.json(student);
});


app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return res.status(404).send("Student not found");
    }

    const deletedStudent = students.splice(studentIndex, 1);
    res.json(deletedStudent);
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
