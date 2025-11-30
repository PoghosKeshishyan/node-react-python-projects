const express = require('express');
const router = express.Router();
const { all, navbar, add, remove, edit } = require("../controllers/navbar");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', navbar);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router;