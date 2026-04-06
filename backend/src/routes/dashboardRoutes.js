const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const requireRoles = require('../middleware/roleGuard');
const dashboardController = require('../controllers/dashboardController');

router.use(authMiddleware);

// ALL roles allowed
router.get(
  '/summary',
  requireRoles(['viewer', 'analyst', 'admin']),
  dashboardController.getSummary
);

router.get(
  '/trends',
  requireRoles(['viewer', 'analyst', 'admin']),
  dashboardController.getTrends
);

module.exports = router;