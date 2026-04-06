const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRoles = require('../middleware/roleGuard');

// ALL routes protected
router.use(authMiddleware);

// Only admin allowed
router.use(requireRoles(['admin']));

const {
  validateCreateUser,
  validateUpdateUser
} = require('../middleware/validateUser');

router.post('/', validateCreateUser, userController.createUser);
router.patch('/:id', validateUpdateUser, userController.updateUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);


module.exports = router;