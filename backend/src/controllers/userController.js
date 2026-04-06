const userService = require('../services/userService');

async function createUser(req, res, next) {

  try {
    const user = await userService.createUser(req.body);
    return res.status(201).json({ success: true, data: user });
  } catch (err) {
    return next(err);
  }
}

function getUsers(req, res, next) {
  try {
    const users = userService.getAllUsers();
    return res.json({ success: true, data: users });
  } catch (err) {
    return next(err);
  }
}

function getUser(req, res, next) {
  try {
    const user = userService.getUserById(req.params.id);
    return res.json({ success: true, data: user });
  } catch (err) {
    return next(err);
  }
}

function updateUser(req, res, next) {
  try {
    const user = userService.updateUser(req.params.id, req.body);

    return res.json({
      success: true,
      data: user
    });

  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createUser,
  getUsers,
  getUser,
  updateUser
};
