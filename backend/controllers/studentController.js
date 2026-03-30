const Student = require('../models/Student');
const path = require('path');
exports.addStudent = async (req, res) => {
  // Fee structure by standard
const feeTable = {
  '1': 50000,
  '2': 55000,
  '3': 60000,
  '4': 65000,
  '5': 70000,
  '6': 75000,
  '7': 80000,
  '8': 85000,
  '9': 90000,
  '10': 95000,
};

  try {
    const { name, email, standard, dateOfBirth,
      parentName, parentContact,address, gender} = req.body;
    const photo = req.files?.photo?.[0]?.filename || null;
    const birthCertificate = req.files?.birthCertificate?.[0]?.filename || null;

    if (!name || !email  || !standard || !dateOfBirth || !parentName || !parentContact || !address || !gender) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Student already exists.' });
    }
    const dob = new Date(dateOfBirth);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear() -
      (today.getMonth() < dob.getMonth() ||
      (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate()) ? 1 : 0);

    const minAge = 5 + parseInt(standard);  // standard 1 → 6 yrs, 2 → 7 yrs, ...
    const maxAge = minAge + 1;

    if (age < minAge || age > maxAge) {
      return res.status(400).json({
        message: `Standard ${standard} students must be aged ${minAge} or ${maxAge}`
      });
    }
    const totalFees = feeTable[standard];
    const student = new Student({
      name,
      email,
      address,
      gender,
      standard,
      dateOfBirth: dob,
      photo,
      birthCertificate,
      totalFees,
      pendingFees: totalFees,
      feeStatus: 'Pending',
      parentName,
      parentContact,
    });    
    await student.save();
    res.status(201).json({ message: 'Student added successfully.' });

  } catch (err) {
  //   if (err.name === "ValidationError") {
  //     // Mongoose validation error
  //     let messages = Object.values(err.errors).map(val => val.message);
  //     return res.status(400).json({ error: messages.join(", ") });
  //   }

  //   if (err.code === 11000) {
  //     // Duplicate key (like email already exists)
  //     return res.status(400).json({ error: "Duplicate field value entered." });
  //   }

  //   res.status(500).json({ error: "Server error" });
  // }

    console.error('Add Student Error:', err);
    res.status(500).json({ message: 'Server error while adding student.' });
  }}




exports.getAllStudents = async (_, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error retrieving students' });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error retrieving student' });
  }
};
exports.getStudentByEmail = async (req, res) => {
  try {
    const email = req.query.email;
    console.log("Fetching student with email:", email);  // 🔍 LOG

    if (!email) {
      return res.status(400).json({ message: "Email query parameter is required" });
    }

    const student = await Student.findOne({ email });

    console.log("Student fetched:", student); // 🔍 LOG

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    console.error("Error in getStudentByEmail:", error);
    res.status(500).json({ message: 'Server error', error });
  }
};


exports.updateStudent = async (req, res) => {
  try {
    const { name, standard,  parentName, parentContact, totalFees, pendingFees, address } = req.body;

    if (!name || !standard  || !parentName || !parentContact) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const updatedData = {
      name,
      standard,
      address,
      parentName,
      parentContact,
      totalFees,
      pendingFees
    };

    // Only update photo if new one uploaded
    if (req.files && req.files.photo) {
      updatedData.photo = req.files.photo[0].filename;
    }

    const student = await Student.findByIdAndUpdate(req.params.id, updatedData, { new: true });

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.status(200).json({ message: 'Student updated successfully', student });
  } catch (err) {
    console.error('Update Student Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};







exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting student' });
  }
};

