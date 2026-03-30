const express = require('express');
const router = express.Router();
const homeworkctrl=require("../controllers/homeworkController")

router.post('/send', homeworkctrl.sendHomework);
router.get('/student/:email', homeworkctrl.viewHomework);

module.exports = router;
