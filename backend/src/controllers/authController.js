const authService = require('../services/authService');

const login = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const token = await authService.loginUser(email, password);

    return res.json({
      success: true,
      data: { token }
    });

  } catch (err) {
    return next(err);
  }
};

module.exports = { login };