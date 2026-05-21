/**
 * @file errorMiddleware.js
 * @description Centralized Express global error handling middleware
 */

/**
 * Global error handler middleware
 * @param {Error} err - Error object
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Log error during development
  if (process.env.NODE_ENV === 'development') {
    console.error(err);
  }

  // Handle Sequelize Unique Constraint Error (e.g. duplicate email)
  if (err.name === 'SequelizeUniqueConstraintError') {
    statusCode = 400;
    message = err.errors ? err.errors[0].message : 'Duplicate field value entered';
  }

  // Handle Sequelize Validation Error
  if (err.name === 'SequelizeValidationError') {
    statusCode = 400;
    message = err.errors ? err.errors.map(el => el.message).join(', ') : 'Invalid input data';
  }

  // Handle Sequelize Database Error (e.g. bad fields or foreign keys)
  if (err.name === 'SequelizeDatabaseError') {
    statusCode = 400;
    message = 'Database operation failed. Invalid data input.';
  }

  // Handle JWT invalid token
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Not authorized, token invalid';
  }

  // Handle JWT expired token
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Not authorized, token expired';
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = {
  errorHandler
};
