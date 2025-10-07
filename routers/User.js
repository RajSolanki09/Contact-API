const express = require('express');
const { Register, Login } = require('../Controllers/UserRouter');
const UserRouter = express.Router();

// user register
// @api dsc : Register a user
// @api route : POST /api/user/register
// @api access : public
// method : POST

UserRouter.post('/register', Register);

UserRouter.post('/login', Login);

module.exports = UserRouter;