const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true ,match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/},
  password: { type: String, required: true, minlength: [8, "Password must be at least 8 characters long"],maxlength: [16, "Password cannot exceed 16 characters"],match: [
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
  ] },
  role: { type: String, enum: ['admin', 'teacher', 'student'], required: true }
});

module.exports = mongoose.model('User', userSchema);
