const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');

const VALID_ROLES = ['viewer', 'analyst', 'admin'];

async function createUser(data) {
  // 1. Check if email already exists
  const existing = userModel.findUserByEmail(data.email);
  console.log("Type:", typeof existing);

  if (existing) {
    console.log("entered")
    throw { code: 'CONFLICT', message: 'Email already exists' };
  }
     console.log("validation role entered")
  // 2. Validate role
  if (!VALID_ROLES.includes(data.role)) {
     console.log("validation role failed")
    throw { code: 'VALIDATION_ERROR', message: 'Invalid role' };
  }
   console.log("validation role passed")

  // 3. Hash password
  const hash = await bcrypt.hash(data.password, 10);
  console.log("Password hashed")

  // 4. Save user
  const result = userModel.createUser({
    name: data.name,
    email: data.email,
    password_hash: hash,
    role: data.role,
    is_active: 1
  });

  console.log("Inserted data",result)

  return { id: result.lastInsertRowid };
}

function getAllUsers() {
  const users = userModel.findAllUsers();

  // Remove password
  return users.map(({ password_hash, ...rest }) => rest);
}

function getUserById(id) {
  const user = userModel.findUserById(id);
  if (!user) {
    throw { code: 'NOT_FOUND', message: 'User not found' };
  }

  const { password_hash, ...rest } = user;
  return rest;
}



function updateUser(id, updates) {
  // 1. Check user exists
  const user = userModel.findUserById(id);
  if (!user) {
    throw { code: 'NOT_FOUND', message: 'User not found' };
  }

  // 2. Validate role ONLY if provided
  if (updates.role !== undefined) {
    if (!VALID_ROLES.includes(updates.role)) {
      throw { code: 'VALIDATION_ERROR', message: 'Invalid role' };
    }
  }

  // 3. Validate is_active ONLY if provided
  if (updates.is_active !== undefined) {
    if (updates.is_active !== 0 && updates.is_active !== 1) {
      throw {
        code: 'VALIDATION_ERROR',
        message: 'is_active must be 0 or 1'
      };
    }
  }

  // 4. Prevent empty update (optional but recommended)
  if (updates.role === undefined && updates.is_active === undefined) {
    throw {
      code: 'VALIDATION_ERROR',
      message: 'No valid fields provided for update'
    };
  }

  // 5. Perform update
  userModel.updateUser(id, {
    role: updates.role ?? user.role,
    is_active: updates.is_active ?? user.is_active
  });

}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser
};