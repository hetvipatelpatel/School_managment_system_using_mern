const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true},
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true,minLength:10,maxLength:10 },
  gender: { type: String, enum: ['Male','Female','Other'], required: true },
  dateOfBirth: { type: Date, required: true },
  address: { type: String, required: true },
  photo: String,

  qualification: { type: String, required: true },
  experience: { type: Number, required: true },
  joiningDate: { type: Date, required: true,    validate: {
      validator: function (v) {
        return v <= new Date(); // Must not be a future date
      },
      message: "Joining date cannot be in the future"
    } },
  subjects: { type: String, required: true },
  classesAssigned: [{ type: String }],
  
  basicSalary: { type: Number, required: true },
  bonus: { type: Number, default: 0,min: [0, "Bonus cannot be negative"] },
  deductions: { type: Number, default: 0,min: [0, "Deduction cannot be negative"],
     },
  netSalary: Number,
  salaryStatus: { type: String, enum: ['Paid','Pending','Partial'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Teacher', teacherSchema);