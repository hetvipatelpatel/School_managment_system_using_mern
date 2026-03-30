const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: "Email, password, and role are required" });
    }

    // Check user in DB
    const user = await User.findOne({ email, role });

    if (!user) {
      return res.status(401).json({ message: "User not found or role mismatch" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // If success
    return res.status(200).json({
      token: "dummy-token", // later use JWT
      user: { email: user.email, role: user.role }
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: 'Email, password, and role required' });
    }

    if (role !== 'teacher' && role !== 'student') {
      return res.status(403).json({ message: 'Only teachers and students can register' });
    }

    // ✅ Check if email exists in corresponding teacher or student collection
    let existingProfile;
    if (role === 'teacher') {
      existingProfile = await Teacher.findOne({ email });
    } else if (role === 'student') {
      existingProfile = await Student.findOne({ email });
    }

    if (!existingProfile) {
      return res.status(404).json({ message: `No ${role} found with this email. Contact admin.` });
    }

    // ✅ Check if user already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already registered' });
    }

    // ✅ Create new user
    const newUser = new User({ email, password, role });
    await newUser.save();

    res.status(201).json({
      message: `${role} registered successfully`,
      user: { email: newUser.email, role: newUser.role }
    });

  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};
