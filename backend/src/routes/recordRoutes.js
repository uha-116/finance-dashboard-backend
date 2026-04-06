const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const requireRoles = require('../middleware/roleGuard');

const recordController = require('../controllers/recordController');
const {
  validateCreateRecord,
  validateUpdateRecord
} = require('../middleware/validateRecord');

// ALL routes need auth
router.use(authMiddleware);

// GET all (viewer, analyst, admin)
router.get(
  '/',
  requireRoles(['viewer', 'analyst', 'admin']),
  recordController.getRecords
);

// GET one
router.get(
  '/:id',
  requireRoles(['viewer', 'analyst', 'admin']),
  recordController.getRecord
);

// CREATE
router.post(
  '/',
  requireRoles(['admin']),
  validateCreateRecord,
  recordController.createRecord
);

// UPDATE
router.patch(
  '/:id',
  requireRoles(['admin']),
  validateUpdateRecord,
  recordController.updateRecord
);

// DELETE
router.delete(
  '/:id',
  requireRoles(['admin']),
  recordController.deleteRecord
);

module.exports = router;