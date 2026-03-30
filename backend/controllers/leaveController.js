const Leave = require("../models/Leave");

// Teacher applies for leave
exports.applyLeave = async (req, res) => {
  try {
    const { teacherEmail, startDate, endDate, reason } = req.body;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // reset to midnight

    // ✅ Condition 1: Only future dates
    if (start < today) {
      return res.status(400).json({ message: "Leave can only be applied for future dates." });
    }

    // ✅ Condition 2: Max 3 days
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1; 
    if (diffDays > 3) {
      return res.status(400).json({ message: "Leave duration exceeds 3 days. Please meet the admin." });
    }

    const newLeave = new Leave({
      teacherEmail,
      startDate,
      endDate,
      reason,
    });

    await newLeave.save();
    res.json({ message: "Leave applied successfully!", leave: newLeave });

  } catch (error) {
    console.error("Error applying leave:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Admin fetch all leaves
exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leaves", error });
  }
};

// Admin update leave status
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // Approved / Rejected

    const leave = await Leave.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    res.json({ message: "Leave status updated", leave });
  } catch (error) {
    res.status(500).json({ message: "Error updating leave status", error });
  }
};

// Teacher fetch his/her leaves
exports.getTeacherLeaves = async (req, res) => {
  try {
    const { email } = req.query;
    const leaves = await Leave.find({ teacherEmail: email }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: "Error fetching teacher leaves", error });
  }
};
