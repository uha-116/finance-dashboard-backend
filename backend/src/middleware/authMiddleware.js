const jwt = require('jsonwebtoken');
const db = require('../config/db');
const errorCodes = require('../utils/errorCodes');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check token exists
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next({
      code: errorCodes.UNAUTHORIZED,
      message: 'No token provided'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Fetch user from DB (SYNC - better-sqlite3)
    const stmt = db.prepare(
      `SELECT id, role, is_active FROM users WHERE id = ?`
    );

    const user = stmt.get(decoded.userId);

    if (!user) {
      return next({
        code: errorCodes.UNAUTHORIZED,
        message: 'User not found'
      });
    }

    // 4. Check if user is active
    if (!user.is_active) {
      return next({
        code: errorCodes.FORBIDDEN,
        message: 'User is inactive'
      });
    }

    // 5. Attach user to request
    req.user = {
      id: user.id,
      role: user.role,
      is_active: user.is_active
    };

    return next();

  } catch (err) {
    return next({
      code: errorCodes.UNAUTHORIZED,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = authMiddleware;
