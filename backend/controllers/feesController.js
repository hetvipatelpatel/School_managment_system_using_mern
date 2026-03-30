const Student = require("../models/Student");
exports.getStudentByStandard=async (req, res) => {
  try {
    const students = await Student.find({ standard: req.params.standard });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}
exports.getStudentByEmail=async (req, res) => {
  try {
    const student = await Student.findOne({ email: req.params.email });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}
exports.updateFees=async (req, res) => {
  try {
    const { email, paidNow } = req.body;

    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Update pending fees
    const newPending = Math.max(student.pendingFees - paidNow, 0);
    student.pendingFees = newPending;

    // Update fee status
    student.feeStatus = newPending === 0 ? "Paid" : "Pending";

    await student.save();
    res.json({ message: "Fees updated successfully", student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}