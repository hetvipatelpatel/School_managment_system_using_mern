const express = require("express");
const router = express.Router();
const resultctrl=require('../controllers/resultController')


router.get("/students/:email/:standard", resultctrl.getStudent);
router.post("/upload",resultctrl.uploadResult);
router.get("/student/:email",resultctrl.viewResult);

module.exports = router;
