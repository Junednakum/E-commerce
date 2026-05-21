/**
 * @file authMiddleware.js
 * @description JWT authentication and Authorization middleware
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const CustomError = require('../utils/customError');

/**
 * Protect routes by verifying JWT access token
 * @async
 * @param {import('express').Request} req - Express Request
 * @param {import('express').Response} res - Express Response
 * @param {import('express').NextFunction} next - Next function
 * @returns {Promise<void>}
 */
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

      // Get user from database (excluding password and refresh token)
      const user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password', 'refreshToken'] }
      });

      if (!user) {
        return next(new CustomError('User no longer exists', 401));
      }

      req.user = user;
      next();
    } catch (error) {
      next(error);
    }
  }

  if (!token) {
    next(new CustomError('Not authorized, no token provided', 401));
  }
};

/**
 * Restrict access to admin-only roles
 * @param {import('express').Request} req - Express Request
 * @param {import('express').Response} res - Express Response
 * @param {import('express').NextFunction} next - Next function
 */
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    next(new CustomError('Not authorized, administrator access required', 403));
  }
};

module.exports = {
  protect,
  admin
};
