const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true},

  standard: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  photo: { type: String }, 
  birthCertificate: { type: String }, // URL or file ref
  parentName: { type: String, required: true },
  parentContact: { type: String, required: true ,minLength:10,maxLength:10},
  address: { type: String, required: true },
  gender: { type: String, required: true , enum: ['Male','Female','Other']},
  totalFees: { type: Number, required: true },
  pendingFees: { type: Number, required: true },
  feeStatus: { type: String, enum: ['Paid', 'Partial', 'Pending'], required: true },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);
