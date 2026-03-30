const Attendance = require("../models/Attendance");
const Teacher = require("../models/Teacher");
const Student = require("../models/Student");
const Timetable = require("../models/Timetable");
// Helper: convert "2025-08-15" -> "Friday"
function dayNameFromISO(isoDate) {
  const d = new Date(isoDate);
  return d.toLocaleDateString("en-US", { weekday: "long" }); // Monday..Sunday
}
exports.getTeacher= async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: "email is required" });

    const teacher = await Teacher.findOne(
      { email },
      { classesAssigned: 1, subjects: 1, name: 1, _id: 0 }
    );
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    res.json(teacher);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
exports.getStudent=async (req, res) => {
  try {
    const { standard } = req.query;
    if (!standard) return res.status(400).json({ message: "standard is required" });

    const students = await Student.find(
      { standard },
      { email: 1, name: 1, _id: 0 }
    ).sort({ name: 1, email: 1 });

    res.json(students);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
exports.getPeriods=async (req, res) => {
  try {
    const { email, standard, date } = req.query;
    if (!email || !standard || !date) {
      return res.status(400).json({ message: "email, standard and date are required" });
    }
    const teacher = await Teacher.findOne({ email }, { name: 1, _id: 0 });
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    const day = dayNameFromISO(date); // e.g. "Friday"
    const periods = await Timetable.find(
      { standard, day, teacher: teacher.name },
      { periodNumber: 1, subject: 1, _id: 0 }
    ).sort({ periodNumber: 1 });

    res.json(periods); // [{periodNumber, subject}]
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}
exports.markAttendance= async (req, res) => {
  try {
    const { date, standard, periodNumber, teacherEmail, records } = req.body;

    if (!date || !standard || !teacherEmail || !Array.isArray(records) || !records.length) {
      return res.status(400).json({ message: "date, standard, teacherEmail and records are required" });
    }

    const teacher = await Teacher.findOne({ email: teacherEmail });
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    // Check if teacher is assigned to this standard
    if (!teacher.classesAssigned?.includes(standard)) {
      return res.status(403).json({ message: "You are not assigned to this standard" });
    }

    const subject = teacher.subjects;

    // ✅ Convert date string to Date object
    const parsedDate = new Date(date);

    // ✅ Extract weekday name (like "Saturday")
    const options = { weekday: "long" };
    const dayName = parsedDate.toLocaleDateString("en-US", options);

    // ✅ Validate against timetable
    const timetableQuery = { standard, day: dayName, teacher: teacher.name };
    if (periodNumber != null) timetableQuery.periodNumber = periodNumber;

    const slots = await Timetable.find(timetableQuery).sort({ periodNumber: 1 });

    if (!slots.length) {
      return res.status(400).json({
        message: `No lecture found in timetable for ${dayName} (standard ${standard}) by ${teacher.name}${
          periodNumber != null ? " at period " + periodNumber : ""
        }.`
      });
    }

    // ✅ Check if attendance already exists for this standard, subject, date, and period
    const existing = await Attendance.findOne({
      date: parsedDate,
      standard,
      subject,
      periodNumber: periodNumber ?? null
    });

    if (existing) {
      return res.status(400).json({ message: "Attendance already marked for this class and subject today" });
    }

    // ✅ Save attendance only once
    const sheet = new Attendance({
      date: parsedDate,
      standard,
      subject,
      teacherEmail,
      periodNumber: periodNumber ?? undefined,
      records
    });

    await sheet.save();

    return res.json({ message: "Attendance marked successfully", sheetId: sheet._id });

  } catch (e) {
    console.warn(e);
    return res.status(500).json({ message: "Server error", error: e.message });
  }
}
exports.getStudentByEmail=async (req, res) => {
  try {
    const { studentEmail } = req.params;

    const attendanceRecords = await Attendance.find({
      "records.studentEmail": studentEmail,
    });

    if (!attendanceRecords || attendanceRecords.length === 0) {
      return res.json([]);
    }

    // Group by date
    const groupedByDate = {};
    for (const rec of attendanceRecords) {
      // normalize date
      let day;
      if (rec.date instanceof Date) {
        day = rec.date.toISOString().split("T")[0];
      } else {
        day = new Date(rec.date).toISOString().split("T")[0];
      }

      const studentRecord = rec.records.find(
        (r) => r.studentEmail === studentEmail
      );

      // 🔹 Fetch teacher name by teacherEmail
      let teacherName = "";
      if (rec.teacherEmail) {
        const teacher = await Teacher.findOne({ email: rec.teacherEmail });
        teacherName = teacher ? teacher.name : rec.teacherEmail; // fallback: email
      }

      if (!groupedByDate[day]) groupedByDate[day] = [];
      groupedByDate[day].push({
        subject: rec.subject,
        teacherName, // now proper name
        status: studentRecord?.status || "Not Marked",
        periodNumber:rec.periodNumber
       
      });
    }

    res.json(groupedByDate);
  } catch (err) {
    console.error("Error fetching student attendance:", err);
    res.status(500).json({ error: "Failed to fetch student attendance" });
  }
}
