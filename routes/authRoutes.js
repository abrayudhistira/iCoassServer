const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const jwtAuth = require('../middleware/authMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;