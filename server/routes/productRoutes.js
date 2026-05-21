/**
 * @file productRoutes.js
 * @description Product endpoint routing definitions
 */

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const { validateProduct } = require('../middleware/validationMiddleware');

router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

// Admin-only catalog mutations
router.post('/', protect, admin, validateProduct, productController.createProduct);
router.put('/:id', protect, admin, validateProduct, productController.updateProduct);
router.delete('/:id', protect, admin, productController.deleteProduct);

module.exports = router;
/**
 * Mounted at: /api/products
 */
