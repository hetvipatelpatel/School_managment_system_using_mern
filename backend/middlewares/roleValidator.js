// middleware/roleValidator.js
const validateRole = (req, res, next) => {
  const { role } = req.params;
  if (!['teacher', 'student'].includes(role.toLowerCase())) {
    return res.status(400).json({ message: 'Invalid role specified' });
  }
  next();
};

// In your routes:
router.get('/:role', validateRole, announcementController.getAnnouncement);