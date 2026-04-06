const db = require('../config/db');
const bcrypt = require('bcrypt');
const errorCodes = require('../utils/errorCodes');
const { generateToken } = require('../utils/token'); // assuming exists

async function loginUser(email, password) {
  // 1. Find user
  const stmt = db.prepare(`SELECT * FROM users WHERE email = ?`);
  const user = stmt.get(email);

  if (!user) {
    throw {
      code: errorCodes.UNAUTHORIZED,
      message: 'Invalid credentials'
    };
  }
  
  // ✅ 2. CHECK ACTIVE STATUS (ADD HERE)
  if (!user.is_active) {
    throw {
      code: errorCodes.FORBIDDEN,
      message: 'User account is inactive'
    };
  }
  
  // 3. Check password
  const isMatch = await bcrypt.compare(password, user.password_hash);

  if (!isMatch) {
    throw {
      code: errorCodes.UNAUTHORIZED,
      message: 'Invalid credentials'
    };
  }

  // 4. Generate token
  const token = generateToken(user);

  return token;
}

module.exports = {
  loginUser
};