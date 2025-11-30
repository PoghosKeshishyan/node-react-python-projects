const express = require('express');
const router = express.Router();
const { all, about_us_content, add, remove, edit } = require("../controllers/about_us_content");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', about_us_content);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router;