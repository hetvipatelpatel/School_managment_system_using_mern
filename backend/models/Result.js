const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  standard: {
    type: Number,
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  examname: { type: String, required: true },

  studentEmail: [{
    type: String,
    required: true
  }],
  marks: {
    type: Number,
    required: true,
    max:100,min:0
  }
}, { timestamps: true });

module.exports = mongoose.model("Result", resultSchema);
