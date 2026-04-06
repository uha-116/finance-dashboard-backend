const express = require('express');
const router = express.Router();
const { validateLogin } = require('../middleware/validateAuth');
const { login } = require('../controllers/authController');
router.post('/login', validateLogin, login);


module.exports = router;