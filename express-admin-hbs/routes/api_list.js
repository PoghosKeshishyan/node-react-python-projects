const express = require('express');
const router = express.Router();
const { api_list } = require('../controllers/api_list');
const { auth } = require('../middlewares/auth');

router.get('/', auth, api_list);

module.exports = router;