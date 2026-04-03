const db = require('../config/db');
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/token');

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  // basic email format check (simple, not perfect)
  if (!email.includes('@')) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  try {
    // ✅ SYNC DB call
    const stmt = db.prepare(`SELECT * FROM users WHERE email = ?`);
    const user = stmt.get(email);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.is_active) {
      return res.status(403).json({ message: 'User inactive' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);

    res.json({ token });

  } catch (err) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { login };