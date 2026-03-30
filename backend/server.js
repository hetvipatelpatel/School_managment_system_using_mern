const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');
dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use('/uploads/students', express.static(path.join(__dirname, 'uploads/students')));
app.use('/uploads/teachers', express.static(path.join(__dirname, 'uploads/teachers')));
app.use('/uploads/materials', express.static(path.join(__dirname, 'uploads/materials')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/teachers', require('./routes/teacherRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/materials', require('./routes/materialsRoutes.js'));
app.use('/api/timetable', require('./routes/timetableRoutes'));
app.use('/api/homework', require('./routes/homeworkRoutes.js'));
app.use('/api/results', require('./routes/resultRoutes.js'));
app.use('/api/announcements', require('./routes/announcementRoutes.js'));
app.use('/api/fees', require('./routes/feesRoutes'));
app.use('/api/leaves', require('./routes/leaveRoutes'));
// server.js (add this line with your other routes)
app.use('/api/attendance', require('./routes/attendanceRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
