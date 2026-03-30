const Result = require("../models/Result");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");

exports.getStudent=async (req, res) => {
  try {
    const { email, standard } = req.params;
    const teacher = await Teacher.findOne({ email });

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    if (!teacher.classesAssigned.includes(Number(standard))) {
      return res.status(403).json({ message: "You are not assigned this standard" });
    }

    const students = await Student.find({ standard: Number(standard) });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}
exports.uploadResult = async (req, res) => {
  try {
    const { standard, subject, examname, results } = req.body; // results = [{ studentName, marks }]

    if (!results || results.length === 0) {
      return res.status(400).json({ message: "No results provided" });
    }

    // Fetch students of the selected standard
    const students = await Student.find({ standard }).select("name email");

    const savedResults = [];
    const duplicateEntries = [];

    for (const r of results) {
      const studentData = students.find(s => s.name === r.studentName);

      if (studentData) {
        // Check for duplicate entry
        const existing = await Result.findOne({
          standard,
          subject,
          examname,
          studentEmail: studentData.email
        });

        if (existing) {
          duplicateEntries.push(`${r.studentName} (${subject} - ${examname})`);
          continue; // skip saving this one
        }

        const newResult = new Result({
          standard,
          subject,
          examname,
          studentEmail: studentData.email,
          marks: r.marks
        });

        savedResults.push(await newResult.save());
      }
    }

    if (duplicateEntries.length > 0 && savedResults.length === 0) {
      return res.status(400).json({
        message: `Results already uploaded for: ${duplicateEntries.join(", ")}`
      });
    }

    res.status(201).json({
      message: "Results saved successfully",
      savedResults,
      duplicates: duplicateEntries
    });
  } catch (err) {
    console.error("Error uploading results:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.viewResult= async (req, res) => {
  try {
    const { email } = req.params;
    const results = await Result.find({ studentEmail: email });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}