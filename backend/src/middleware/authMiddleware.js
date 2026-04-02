const jwt = require('jsonwebtoken');
const db = require('../config/db');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check token exists
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Fetch user from DB
    db.get(
      `SELECT id, role, is_active FROM users WHERE id = ?`,
      [decoded.userId],
      (err, user) => {
        if (err) return res.status(500).json({ message: 'DB error' });

        if (!user) {
          return res.status(401).json({ message: 'User not found' });
        }

        // 4. Check if user is active
        if (!user.is_active) {
          return res.status(403).json({ message: 'User is inactive' });
        }

        // 5. Attach user to request
        req.user = {
          id: user.id,
          role: user.role
        };

        next();
      }
    );
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = authMiddleware;