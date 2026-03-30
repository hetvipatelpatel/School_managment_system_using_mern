const express = require("express");
const router = express.Router();
const leaveController = require("../controllers/leaveController");

// Teacher
router.post("/apply", leaveController.applyLeave);
router.get("/teacher", leaveController.getTeacherLeaves);

// Admin
router.get("/all", leaveController.getAllLeaves);
router.put("/update/:id", leaveController.updateLeaveStatus);

module.exports = router;
