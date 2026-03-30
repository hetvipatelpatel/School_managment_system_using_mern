// controllers/announcementController.js
const Announcement = require('../models/Announcement');
exports.sendAnnouncement = async (req, res) => {
  try {
    const { title, content, role } = req.body;

    // Validate required fields
    if (!title || !content || !role) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: {
          title: !title ? 'Title is required' : undefined,
          content: !content ? 'Content is required' : undefined,
          role: !role ? 'Recipient role is required' : undefined
        }
      });
    }

    // Validate role enum
    const validRoles = ['both', 'teacher', 'student'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: {
          role: 'Role must be one of: both, teacher, student'
        }
      });
    }

    const announcement = new Announcement({
      title,
      content,
      role,
      createdBy: req.user?._id // Optional if you have authentication
    });

    await announcement.save();
    res.status(201).json(announcement);
  } catch (error) {
    console.error('Error creating announcement:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

exports.getAnnouncement = async (req, res) => {
  try {
    const { role } = req.params;
    
    // Validate and normalize the role parameter
    const announcements = await Announcement.find({
    $or: [
      { role: role },
      { role: 'both' }
    ]
  });
    res.json(announcements);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({ message: error.message });

  }
}
exports.viewAnnouncement=async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}