const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      default: () => new Date(), // always saves as Date object
    },
    standard: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    teacherEmail: {
      type: String,
      required: true,
    },
    periodNumber: {   
      type: Number,
      required: true,
    },
    records: [
      {
        studentEmail: { type: String, required: true },
        status: { type: String, enum: ["Present", "Absent"], required: true },
      },
    ],
  },
  { timestamps: true }
);

// prevent duplicate attendance for same date, standard, subject
attendanceSchema.index({ date: 1, standard: 1, subject: 1 }, { unique: true });

// const Attendance = mongoose.model("Attendance", attendanceSchema);
module.exports = mongoose.model("Attendance", attendanceSchema);

