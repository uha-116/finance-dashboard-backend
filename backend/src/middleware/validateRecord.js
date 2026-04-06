const errorCodes = require('../utils/errorCodes');

function validateCreateRecord(req, res, next) {
  const { amount, type, category, date } = req.body;

  if (!amount || !type || !category || !date) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'All fields are required'
    });
  }

  if (isNaN(amount)) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'Amount must be a number'
    });
  }

  next();
}

function validateUpdateRecord(req, res, next) {
  if (Object.keys(req.body).length === 0) {
    return next({
      code: errorCodes.VALIDATION_ERROR,
      message: 'No fields to update'
    });
  }

  next();
}

module.exports = {
  validateCreateRecord,
  validateUpdateRecord
};