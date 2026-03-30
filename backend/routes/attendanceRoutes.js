// routes/attendanceRoutes.js
const express = require('express');
const router = express.Router();
const attectrl = require('../controllers/attendanceController');

router.get("/teacher/profile",attectrl.getTeacher);
router.get("/students",attectrl.getStudent );
router.get("/periods", attectrl.getPeriods);
router.post("/mark",attectrl.markAttendance);
router.get("/student/:studentEmail", attectrl.getStudentByEmail);



module.exports = router;
