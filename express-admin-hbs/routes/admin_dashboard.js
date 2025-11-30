const express = require('express');
const router = express.Router();
const { admin_dashboard } = require('../controllers/admin_dashboard');
const { auth } = require('../middlewares/auth');

router.get('/', auth, admin_dashboard);

module.exports = router;