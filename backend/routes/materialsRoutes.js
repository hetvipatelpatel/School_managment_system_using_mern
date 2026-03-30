const express = require('express');
const router = express.Router();
const materialctrl=require("../controllers/materialController")
const upload = require('../middlewares/uploadMaterial');

router.post('/upload',upload.single('file'),materialctrl.sendMaterial);
router.get('/download/:filename',materialctrl.downloadMterial );
router.get('/student/:email',materialctrl.viewMaterial );

module.exports = router;
