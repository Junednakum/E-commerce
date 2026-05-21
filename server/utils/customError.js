/**
 * @file customError.js
 * @description Custom Error class with support for HTTP status codes
 */

class CustomError extends Error {
  /**
   * Creates an instance of CustomError.
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP Status Code
   */
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = CustomError;
