const express = require('express');
const router = express.Router();

// Dummy route
router.get('/test', (req, res) => {
  res.send('Admin route working!');
});

module.exports = router;
