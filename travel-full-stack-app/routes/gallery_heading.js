const express = require('express');
const router = express.Router();
const { all, gallery_heading, add, remove, edit } = require("../controllers/gallery_heading");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', gallery_heading);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router;