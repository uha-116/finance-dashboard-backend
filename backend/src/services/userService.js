const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const errorCodes = require('../utils/errorCodes');


async function createUser(data) {
  // 1. Check if email already exists
  const existing = userModel.findUserByEmail(data.email);
  console.log("Type:", typeof existing);

  if (existing) {
    console.log("entered")
    throw { code: errorCodes.CONFLICT, message: 'Email already exists' };
  }
  
  const VALID_ROLES = ['viewer', 'analyst', 'admin'];

if (!VALID_ROLES.includes(data.role)) {
  throw {
    code: errorCodes.VALIDATION_ERROR,
    message: 'Invalid role'
  };
}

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

  return getUserById(result.lastInsertRowid);
}

function getAllUsers() {
  const users = userModel.findAllUsers();

  // Remove password
  return users.map(({ password_hash, ...rest }) => rest);
}

function getUserById(id) {
  const user = userModel.findUserById(id);
  if (!user) {
    throw { code: errorCodes.NOT_FOUND, message: 'User not found' };
  }

  const { password_hash, ...rest } = user;
  return rest;
}



function updateUser(id, updates) {
  // 1. Check user exists
  const user = userModel.findUserById(id);
  if (!user) {
    throw { code: errorCodes.NOT_FOUND, message: 'User not found' };
  }

  // 3. Prevent empty update
  if (updates.role === undefined && updates.is_active === undefined) {
    throw {
      code: errorCodes.VALIDATION_ERROR,
      message: 'No valid fields provided for update'
    };
  }


  // 4. Perform update
  userModel.updateUser(id, {
    role: updates.role ?? user.role,
    is_active: updates.is_active ?? user.is_active
  });

  // ✅ 5. FETCH UPDATED USER
  const updatedUser = userModel.findUserById(id);

  // ✅ 6. REMOVE PASSWORD
  const { password_hash, ...safeUser } = updatedUser;

  return safeUser;
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser
};
