const express = require('express');
const router = express.Router();
const { get_media, upload_media, delete_media } = require('../controllers/media');
const { auth } = require('../middlewares/auth');
const { upload } = require('../middlewares/upload');

router.get('/', auth, get_media);
router.post('/upload', auth, upload.array('media'), upload_media);
router.post('/delete', auth, delete_media);

module.exports = router;