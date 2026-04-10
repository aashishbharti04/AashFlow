const express = require('express');
const router = express.Router();
const multer = require('multer');
const { createImage, uploadLogo } = require('../controllers/imageController');

const upload = multer({ dest: 'uploads/' });

router.post('/', createImage);
router.post('/logo', upload.single('logo'), uploadLogo);

module.exports = router;
