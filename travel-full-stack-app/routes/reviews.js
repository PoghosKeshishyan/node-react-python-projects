const express = require('express');
const router = express.Router();
const { all, review, add, remove, edit } = require("../controllers/reviews");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', review);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router;