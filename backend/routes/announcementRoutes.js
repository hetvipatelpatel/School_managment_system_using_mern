const express = require('express');
const router = express.Router();
const { sendAnnouncement ,getAnnouncement,viewAnnouncement} = require('../controllers/announcementController');


router.post('/send', sendAnnouncement)
router.get('/role/:role',getAnnouncement)
router.get("/", viewAnnouncement);
module.exports = router;
