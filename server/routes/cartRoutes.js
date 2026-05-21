/**
 * @file cartRoutes.js
 * @description Shopping cart endpoint routing definitions
 */

const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // protect all cart endpoints

router.get('/', cartController.getCart);
router.post('/', cartController.addToCart);
router.put('/', cartController.updateCartItem);
router.delete('/', cartController.removeFromCart);
router.delete('/clear', cartController.clearCart);

module.exports = router;
/**
 * Mounted at: /api/cart
 */
