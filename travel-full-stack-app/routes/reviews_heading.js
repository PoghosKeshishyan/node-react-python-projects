const express = require('express');
const router = express.Router();
const { all, review_heading, add, remove, edit } = require("../controllers/reviews_heading");
const { auth } = require("../middleware/auth");

router.get('/', all);
router.get('/:id', review_heading);
router.post('/add', auth, add);
router.post('/remove/:id', auth, remove);
router.put('/edit/:id', auth, edit);

module.exports = router;