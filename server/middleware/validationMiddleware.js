/**
 * @file validationMiddleware.js
 * @description Input validation middleware for registration, login, and product CRUD
 */

const CustomError = require('../utils/customError');

/**
 * Validate user registration request body
 * @param {import('express').Request} req - Express Request
 * @param {import('express').Response} res - Express Response
 * @param {import('express').NextFunction} next - Next function
 */
const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || name.trim() === '') {
    return next(new CustomError('Name is required', 400));
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return next(new CustomError('Please enter a valid email address', 400));
  }

  if (!password || password.length < 6) {
    return next(new CustomError('Password must be at least 6 characters long', 400));
  }

  next();
};

/**
 * Validate user login request body
 * @param {import('express').Request} req - Express Request
 * @param {import('express').Response} res - Express Response
 * @param {import('express').NextFunction} next - Next function
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new CustomError('Email and password are required', 400));
  }

  next();
};

/**
 * Validate product creation/updating request body
 * @param {import('express').Request} req - Express Request
 * @param {import('express').Response} res - Express Response
 * @param {import('express').NextFunction} next - Next function
 */
const validateProduct = (req, res, next) => {
  const { name, description, price, imageUrl, category, stock } = req.body;

  if (!name || name.trim() === '') {
    return next(new CustomError('Product name is required', 400));
  }

  if (!description || description.trim() === '') {
    return next(new CustomError('Product description is required', 400));
  }

  if (price === undefined || isNaN(Number(price)) || Number(price) < 0) {
    return next(new CustomError('Price must be a valid positive number', 400));
  }

  if (!imageUrl || imageUrl.trim() === '') {
    return next(new CustomError('Image URL is required', 400));
  }

  if (!category || category.trim() === '') {
    return next(new CustomError('Category is required', 400));
  }

  if (stock === undefined || isNaN(Number(stock)) || Number(stock) < 0) {
    return next(new CustomError('Stock must be a valid positive integer', 400));
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateProduct
};
