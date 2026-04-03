const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRoles = require('../middleware/roleGuard');

// ALL routes protected
router.use(authMiddleware);

// Only admin allowed
router.use(requireRoles(['admin']));

router.post('/', userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.patch('/:id', userController.updateUser);

module.exports = router;