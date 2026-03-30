const multer = require('multer');
const Material = require('../models/Material');
const Teacher = require('../models/Teacher');
const Student = require('../models/Student');
const upload = require('../middlewares/uploadMaterial');
const path = require('path');
exports.sendMaterial=  async (req, res) => {
 try {
    const { title, standard, subject, teacherEmail } = req.body;

    if (!req.file || !title || !standard ||!subject|| !teacherEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Example: Check if teacher has this standard
    const teacher = await Teacher.findOne({ email: teacherEmail });
    if (!teacher || !teacher.classesAssigned.includes(standard)) {
      return res.status(400).json({ message: "Invalid standard for this teacher" });
    }
    const newMaterial = new Material({
      title,
      standard: parseInt(standard),
      subject,
      teacherEmail,
      filePath:req.file.filename, // store filename or path
    });
    await newMaterial.save();
    res.json({ message: "Material uploaded successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}
exports.viewMaterial=async (req, res) => {
  try {
    const email = req.params.email;

    // 1. Find student by email
    const student = await Student.findOne({ email: email });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // 2. Fetch materials matching student's standard
    const materials = await Material.find({
      standard: student.standard,
    });
    
    // 3. Return materials
    res.json(materials);
  } catch (err) {
    console.error("Error fetching student materials:", err);
    res.status(500).json({ error: err.message });
  }
}
exports.downloadMterial=(req, res) => {
  const filePath = path.join(__dirname, '../uploads/materials', req.params.filename);
   console.log("Looking for file:", filePath); 
  res.download(filePath, (err) => {
    if (err) {
      console.error("Download error:", err);
      res.status(500).send("Error downloading file.");
    }
  });
}