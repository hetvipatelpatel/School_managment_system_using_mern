const express = require('express');
const router = express.Router();
const  timetableController  = require('../controllers/timetableController');

router.get('/teacher/:email', timetableController.getTimetableByTeacher);
router.get('/standard', timetableController.getTimetableByStandard);
router.get('/standard/:standard', timetableController.getTimetableByStandard);
router.post('/set', timetableController.setTimetable);
router.get('/all', timetableController.getTimetable);
router.put('/update/:id', timetableController.updateTimetable);
router.delete('/delete/:id', timetableController.deleteTimetable);

module.exports = router;
