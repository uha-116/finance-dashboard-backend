const errorCodes = require('../utils/errorCodes');
const { isValidEmail } = require('../utils/validators');

function validateCreateUser(req, res, next) {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'All fields are required'
    });
  }



if (!isValidEmail(email)) {
  return next({
    code: errorCodes.VALIDATION_ERROR,
    message: 'Invalid email format',
    field: 'email'
  });
}

  if (password.length < 8) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'Password must be at least 8 chars'
    });
  }

  next();
}

function validateUpdateUser(req, res, next) {
  const { role, is_active } = req.body;

  if (role === undefined && is_active === undefined) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'No fields to update'
    });
  }

  if (role) {
    const validRoles = ['viewer', 'analyst', 'admin'];
    if (!validRoles.includes(role)) {
      return next({
        code: errorCodes.VALIDATION_ERROR,
        message: 'Invalid role'
      });
    }
  }

  if (is_active !== undefined && is_active !== 0 && is_active !== 1) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'is_active must be 0 or 1'
    });
  }

  next();
}

module.exports = {
  validateCreateUser,
  validateUpdateUser
};