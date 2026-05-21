/**
 * @file userController.js
 * @description User profile management and administrative user list controllers
 */

const User = require('../models/User');
const CustomError = require('../utils/customError');

/**
 * @desc    Get current user profile
 * @route   GET /api/users/profile
 * @access  Private
 * @async
 */
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password', 'refreshToken'] }
    });

    if (!user) {
      return next(new CustomError('User not found', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 * @async
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return next(new CustomError('User not found', 404));
    }

    const { name, email, password } = req.body;

    user.name = name || user.name;
    
    if (email && email !== user.email) {
      // Check if email is already taken by another user
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return next(new CustomError('Email is already in use', 400));
      }
      user.email = email;
    }

    if (password) {
      user.password = password;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all users (Admin only)
 * @route   GET /api/users
 * @access  Private/Admin
 * @async
 */
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password', 'refreshToken'] },
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      message: 'Users fetched successfully',
      data: users
    });
  } catch (error) {
    next(error);
  }
};
