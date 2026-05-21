/**
 * @file paymentRoutes.js
 * @description Payment endpoints routing definitions
 */

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/checkout', protect, paymentController.checkout);

module.exports = router;
/**
 * Mounted at: /api/payment
 */
