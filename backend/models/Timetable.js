const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  standard: String,
  subject: String,
  day: {
    type: String,
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  }, 
  teacher: {
    type: String,
    ref: 'Teacher',
    required: true,},
    periodNumber: {
    type: Number,
  }
});

module.exports = mongoose.model('Timetable', timetableSchema);
