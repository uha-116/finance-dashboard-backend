require('dotenv').config();
const db = require('./src/config/db');


db.run(
  `UPDATE users SET is_active = 1 WHERE email = ?`,
  ['test@example.com'],
  function (err) {
    if (err) {
      console.error('Error:', err.message);
    } else {
      console.log('User updated successfully');
    }
  }
);