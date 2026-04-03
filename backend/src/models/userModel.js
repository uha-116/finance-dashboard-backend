const db = require('../config/db');

// CREATE
function createUser(user) {
  const stmt = db.prepare(`
    INSERT INTO users (name, email, password_hash, role, is_active)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    user.name,
    user.email,
    user.password_hash,
    user.role,
    user.is_active ?? 1 // better-sqlite uses 0/1
  );

  return result;
}

// FIND BY EMAIL
function findUserByEmail(email) {
  const stmt = db.prepare(`SELECT * FROM users WHERE email = ?`);
  return stmt.get(email);
}

// FIND BY ID
function findUserById(id) {
  return db.prepare(`SELECT * FROM users WHERE id = ?`).get(id);
}

// FIND ALL
function findAllUsers() {
  return db.prepare(`SELECT * FROM users`).all();
}

// UPDATE
function updateUser(id, updates) {
  const stmt = db.prepare(`
    UPDATE users
    SET role = ?, is_active = ?
    WHERE id = ?
  `);

  const result = stmt.run(
    updates.role,
    updates.is_active ?? 1,
    id
  );

  return result;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  findAllUsers,
  updateUser
};