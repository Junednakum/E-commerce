/**
 * @file userRoutes.js
 * @description User endpoints routing definitions
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/profile', protect, userController.getProfile);
router.put('/profile', protect, userController.updateProfile);
router.get('/', protect, admin, userController.getUsers);

module.exports = router;
/**
 * Mounted at: /api/users
 */
