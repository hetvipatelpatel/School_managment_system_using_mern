const Teacher = require('../models/Teacher');

const calculateNet = (basic, bonus, deductions) => basic + bonus - deductions;

exports.addTeacher = async (req, res) => {

  try {
    const {
      name, email, phone, gender, dateOfBirth, address,
      qualification, experience, joiningDate, subjects,
      classesAssigned, basicSalary, bonus, deductions
    } = req.body;
    const photo = req.file ? req.file.filename : null;

    if (!name || !email || !phone || !gender || !dateOfBirth || !address ||
        !qualification || !experience || !joiningDate || !subjects || !basicSalary) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const netSalary = calculateNet(Number(basicSalary), Number(bonus || 0), Number(deductions || 0));

    const teacher = new Teacher({
      name, email, phone, gender, dateOfBirth,
      address, qualification, experience,
      joiningDate, subjects,
      classesAssigned: classesAssigned ? classesAssigned.split(',') : [],
      basicSalary, bonus, deductions,
      netSalary,photo
    });

    await teacher.save();
    res.status(201).json({ message: 'Teacher registered successfully.', teacher });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error while adding teacher' });
  }
};

exports.getAllTeachers = async (_, res) => {
  const teachers = await Teacher.find();
  res.json(teachers);
};

exports.getTeacherById = async (req, res) => {
  const t = await Teacher.findById(req.params.id);
  if (!t) return res.status(404).json({ message: 'Not found' });
  res.json(t);
};

// ✅ Update teacher
exports.updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    // Allowed fields only
    const { name, email,   basicSalary, deductions, bonus } = req.body;

    const updateFields = { name, email, basicSalary, deductions, bonus };

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      id,
      updateFields,
      { new: true, runValidators: true }
    );

    if (!updatedTeacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json({ message: "Teacher updated successfully", teacher: updatedTeacher });
  } catch (err) {
    console.error("Update Teacher Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getTeacherByEmail = async (req, res) => {
  try {
    const email = req.query.email;
    console.log("Fetching teacher with email:", email);
    const teacher = await Teacher.findOne({ email });

    if (!teacher) {
      return res.status(404).json({ message: 'Teacher not found' });
    }

    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

exports.deleteTeacher = async (req, res) => {
  await Teacher.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
};
exports.getStandard =async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ email: req.params.email }, { classesAssigned: 1, _id: 0 });
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    res.json({ classesAssigned: teacher.classesAssigned });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};