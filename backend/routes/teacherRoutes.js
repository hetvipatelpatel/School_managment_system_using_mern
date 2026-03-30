const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/teacherController');
const upload = require('../middlewares/uploadTeacher');

router.post('/add', upload.single( 'photo')
, ctrl.addTeacher);
router.get('/profile', ctrl.getTeacherByEmail);
router.get('/my-standards/:email', ctrl.getStandard)
router.get('/all', ctrl.getAllTeachers);
router.get('/:id', ctrl.getTeacherById);
router.put('/update/:id', upload.single('photo'), ctrl.updateTeacher);
router.delete('/delete/:id', ctrl.deleteTeacher);
module.exports = router;
