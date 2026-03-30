const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema({
  title: { type: String, required: true },
  filePath: { type: String, required: true },
  teacherEmail: { type: String, required: true },
  standard:{ type: String, required: true },
  subject: { type: String, required: true }
});

module.exports = mongoose.model("Material", materialSchema);
