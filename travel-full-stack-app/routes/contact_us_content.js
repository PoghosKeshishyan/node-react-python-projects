const express = require('express');
const router = express.Router();
const { all, contact_us_content, add, remove, edit } = require("../controllers/contact_us_content");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', contact_us_content);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router; 