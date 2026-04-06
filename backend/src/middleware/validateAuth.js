const errorCodes = require('../utils/errorCodes');
const { isValidEmail } = require('../utils/validators');

function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || !password) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'Email and password required'
    });
  }

  if (typeof email !== 'string') {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'Email must be a string'
    });
  }



if (!isValidEmail(email)) {
  return next({
    code: errorCodes.VALIDATION_ERROR,
    message: 'Invalid email format'
  });
}

  if (typeof password !== 'string') {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'Password must be a string'
    });
  }

  next();
}

module.exports = { validateLogin };