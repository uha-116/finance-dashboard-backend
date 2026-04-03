const userService = require('../services/userService');

async function createUser(req, res, next) {
  try {
     console.log("BODY:", req.body); // 
    const user = await userService.createUser(req.body);
    console.log("Got response",user)
    res.status(201).json({ success: true, data: user });
  } catch (err) {
     res.json({
      success: false,
      error: {
        code: err.code || 'INTERNAL_ERROR',
        message: err.message || 'Something went wrong'
      }
    });
    // next(err);
  }
}

function getUsers(req, res, next) {
  try {
    const users = userService.getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
      res.json({
      success: false,
      error: {
        code: err.code || 'INTERNAL_ERROR',
        message: err.message || 'Something went wrong'
      }
    });
    // next(err);
  }
}

function getUser(req, res, next) {
  try {
    const user = userService.getUserById(req.params.id);
    res.json({ success: true, data: user });
  } catch (err) {
      res.json({
      success: false,
      error: {
        code: err.code || 'INTERNAL_ERROR',
        message: err.message || 'Something went wrong'
      }
    });
     
    
    // next(err);
  }
}

function updateUser(req, res, next) {
  try {
    const user = userService.updateUser(req.params.id, req.body);
    res.json({ success: true, data: user });
  } catch (err) {
     res.json({
      success: false,
      error: {
        code: err.code || 'INTERNAL_ERROR',
        message: err.message || 'Something went wrong'
      }
    });
    // next(err);
  }
}

module.exports = {
  createUser,
  getUsers,
  getUser,
  updateUser
};