const errorCodes = require('../utils/errorCodes');

const requireRoles = (allowedRoles) => {
  return (req, res, next) => {

    // user comes from authMiddleware
    const user = req.user;

    if (!user) {
      return next({
        code: errorCodes.UNAUTHORIZED,
        message: 'Unauthorized'
      });
    }

    // Check role
    if (!allowedRoles.includes(user.role)) {
      return next({
        code: errorCodes.FORBIDDEN,
        message: 'Forbidden: insufficient role'
      });
    }

    return next();
  };
};

module.exports = requireRoles;
