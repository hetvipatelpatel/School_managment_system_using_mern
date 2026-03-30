const Timetable = require('../models/Timetable');
const Teacher=require('../models/Teacher')
exports.setTimetable = async (req, res) => {
  try {
    const { standard, day, periodNumber } = req.body;

    // Check if same standard, day, and periodNumber already exists
    const existingEntry = await Timetable.findOne({ standard, day, periodNumber });

    if (existingEntry) {
      return res.status(400).json({ message: `Period ${periodNumber} for Standard ${standard} on ${day} is already set.` });
    }

    // Save new entry
    const entry = new Timetable(req.body);
    await entry.save();

    res.json({ message: "Timetable set successfully" });
  } catch (error) {
    console.error("Error setting timetable:", error);
    res.status(500).json({ message: "Error setting timetable" });
  }
};

// controller
exports.getTimetable = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .sort({ standard: 1, day: 1, periodNumber: 1 }); // 🔹 multi-sort
    res.json(timetables);
  } catch (error) {
    res.status(500).json({ message: "Error fetching timetable", error });
  }
};

exports.updateTimetable = async (req, res) => {
  try {
    const { id } = req.params;
    const { day, periodNumber } = req.body;

    // 1. Get the current timetable
    const currentTimetable = await Timetable.findById(id);
    if (!currentTimetable) {
      return res.status(404).json({ message: "Timetable not found" });
    }

    // 2. Check if another timetable already exists for same day & periodNumber
    const existing = await Timetable.findOne({
      _id: { $ne: id }, // exclude current record
      day,
      periodNumber,
      standard: currentTimetable.standard, // same standard
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: `Already set for ${day}, Period ${periodNumber}` });
    }

    // 3. Update only day & periodNumber
    currentTimetable.day = day;
    currentTimetable.periodNumber = periodNumber;
    await currentTimetable.save();

    res.json({ message: "Timetable updated successfully!", updated: currentTimetable });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update timetable." });
  }
};

// controllers/timetableController.js

exports.getTimetableByStandard = async (req, res) => {
  try {
    const standard = req.params.standard || req.query.standard;
    console.log("🛠 Standard received in API:", standard);

    // Fetch and sort
    let timetable = await Timetable.find({
      $or: [{ standard: standard }, { standard: Number(standard) }]
    }).lean();

    if (!timetable || timetable.length === 0) {
      return res.status(404).json({ message: "No timetable found for this standard" });
    }

    // Custom day order
    const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    timetable.sort((a, b) => {
      // First sort by standard (number/string safe)
      const stdA = isNaN(a.standard) ? a.standard : Number(a.standard);
      const stdB = isNaN(b.standard) ? b.standard : Number(b.standard);
      if (stdA !== stdB) return stdA - stdB;

      // Then by day order
      const dayDiff = dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
      if (dayDiff !== 0) return dayDiff;

      // Then by period number
      return a.periodNumber - b.periodNumber;
    });

    res.json(timetable);
  } catch (error) {
    console.error("Error fetching timetable:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// In timetableController.js
// timetableController.js
exports.getTimetableByTeacher = async (req, res) => {
  try {
    const teacherEmail = req.params.email;
    
    // First get teacher details to get their name
    const teacher = await Teacher.findOne({ email: teacherEmail });
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    // Then find timetable entries with teacher's name
    const timetable = await Timetable.find({ teacher: teacher.name })
      .sort({ day: 1, periodNumber: 1 });

    if (!timetable || timetable.length === 0) {
      return res.status(404).json({ 
        message: "No classes found for this teacher" 
      });
    }

    res.json(timetable);
  } catch (error) {
    console.error("Error in getTimetableByTeacher:", error);
    res.status(500).json({ 
      message: "Server error",
      error: error.message 
    });
  }
};




exports.deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Teacher deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed.' });
  }
};
