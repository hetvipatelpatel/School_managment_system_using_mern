const Homework = require('../models/Homework');
const Teacher = require('../models/Teacher');
const Student = require('../models/Student');
exports.sendHomework=async (req, res) => {
    try {
        const { teacherEmail, standard, subject, homework } = req.body;

        if (!teacherEmail || !standard || !subject || !homework) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newHomework = new Homework({
            teacherEmail,
            standard,
            subject,
            homework
        });

        await newHomework.save();
        res.status(201).json({ message: "Homework sent successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}
exports.viewHomework=async (req, res) => {
    try {
        const student = await Student.findOne({ email: req.params.email });
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        const homeworkList = await Homework.find({ standard: student.standard }).sort({ date: -1 });
        res.json(homeworkList);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}