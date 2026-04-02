const requireRoles = (allowedRoles) => {
  return (req, res, next) => {

    // user comes from authMiddleware
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Check role
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ message: 'Forbidden: insufficient role' });
    }

    next();
  };
};

module.exports = requireRoles;