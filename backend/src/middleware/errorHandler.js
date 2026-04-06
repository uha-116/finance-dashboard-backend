const errorCodes = require('../utils/errorCodes');

function errorHandler(err, req, res, next) {
  console.error("ERROR:", err);

      
// ✅ STEP 1: Normalize external errors (like body-parser)
  if (err.type === 'entity.parse.failed') {
    err.code = errorCodes.VALIDATION_ERROR;
    err.message = 'Invalid JSON format';
  }

  let statusCode = 500;
  const knownCodes = new Set(Object.values(errorCodes));
  const code = knownCodes.has(err?.code) ? err.code : errorCodes.INTERNAL_ERROR;
  const message = code === errorCodes.INTERNAL_ERROR
    ? 'Internal server error'
    : err?.message || 'Something went wrong';

  switch (code) {
    case errorCodes.VALIDATION_ERROR:
      statusCode = 400;
      break;
    case errorCodes.UNAUTHORIZED:
      statusCode = 401;
      break;
    case errorCodes.FORBIDDEN:
      statusCode = 403;
      break;
    case errorCodes.NOT_FOUND:
      statusCode = 404;
      break;
    case errorCodes.CONFLICT:
      statusCode = 409;
      break;
    default:
      statusCode = 500;
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message
    }
  });
}

module.exports = errorHandler;
