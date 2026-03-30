// module.exports = router;
const express = require("express");
const router = express.Router();
const feesctrl = require('../controllers/feesController');

router.get("/students/:standard",feesctrl.getStudentByStandard );
router.get("/student/:email", feesctrl.getStudentByEmail);
router.put("/update", feesctrl.updateFees);

module.exports = router;
