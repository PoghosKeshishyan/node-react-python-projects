const express = require('express');
const router = express.Router();
const { all, gallery, add, remove, edit } = require("../controllers/gallery");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', gallery);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router;