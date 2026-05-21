/**
 * @file generateToken.js
 * @description JWT token generation utilities for access and refresh tokens
 */

const jwt = require('jsonwebtoken');

/**
 * Generate a short-lived access JWT token
 * @param {number|string} userId - User identifier
 * @param {string} role - User role (e.g. 'user', 'admin')
 * @returns {string} Signed JWT Access Token
 */
const generateAccessToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRE || '15m' }
  );
};

/**
 * Generate a long-lived refresh JWT token
 * @param {number|string} userId - User identifier
 * @returns {string} Signed JWT Refresh Token
 */
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
  );
};

module.exports = {
  generateAccessToken,
  generateRefreshToken
};
