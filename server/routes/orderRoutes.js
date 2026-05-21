/**
 * @file orderRoutes.js
 * @description Order endpoint routing definitions
 */

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, orderController.createOrder);
router.get('/mine', protect, orderController.getMyOrders);
router.get('/:id', protect, orderController.getOrderById);

// Admin-only order overview & status mutation endpoints
router.get('/', protect, admin, orderController.getOrders);
router.put('/:id', protect, admin, orderController.updateOrderStatus);

module.exports = router;
/**
 * Mounted at: /api/orders
 */
