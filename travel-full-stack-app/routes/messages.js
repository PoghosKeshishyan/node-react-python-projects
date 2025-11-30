const express = require('express');
const router = express.Router();
const { all, add, remove } = require("../controllers/messages");
const { auth } = require("../middleware/auth");

router.get('/', auth, all);
router.post('/add', add);
router.post('/remove/:id', auth, remove);

module.exports = router;