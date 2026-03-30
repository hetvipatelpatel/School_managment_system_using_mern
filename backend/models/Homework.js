const mongoose = require('mongoose');

const HomeworkSchema = new mongoose.Schema({
    standard: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    homework: {
        type: String,
        required: true
    },
    teacherEmail: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Homework', HomeworkSchema);
