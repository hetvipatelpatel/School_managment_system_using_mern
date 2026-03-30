const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  teacherEmail: { type: String, required: true }, // store teacher's email
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  reason: { type: String, required: true },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Leave", leaveSchema);
