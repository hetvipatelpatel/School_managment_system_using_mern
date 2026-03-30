const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/studentController');
// const upload = require('../middlewares/uploadMiddleware');
const upload =require('../middlewares/uploadMiddlewares')
router.post('/add',  upload.fields([
    { name: 'photo', maxCount: 1 },
    { name: 'birthCertificate', maxCount: 1 },
  ]),ctrl.addStudent);

router.get('/', ctrl.getAllStudents);
router.get('/profile',ctrl.getStudentByEmail);

router.get('/:id',ctrl.getStudentById);
router.put('/update/:id', upload.fields([
    { name: 'photo', maxCount: 1 }]), ctrl.updateStudent);
router.delete('/delete/:id', ctrl.deleteStudent);




module.exports = router;
