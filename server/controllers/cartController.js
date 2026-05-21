/**
 * @file cartController.js
 * @description Controller for managing shopping cart operations (get, add, update, delete)
 */

const { CartItem, Product } = require('../models');
const CustomError = require('../utils/customError');

/**
 * @desc    Get current user's cart items
 * @route   GET /api/cart
 * @access  Private
 * @async
 */
exports.getCart = async (req, res, next) => {
  try {
    const cartItems = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl', 'category', 'stock'] }],
      order: [['createdAt', 'ASC']]
    });

    res.status(200).json({
      success: true,
      message: 'Cart retrieved successfully',
      data: cartItems
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add item to cart
 * @route   POST /api/cart
 * @access  Private
 * @async
 */
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return next(new CustomError('Product ID is required', 400));
    }

    const qty = Number(quantity) || 1;

    // Check if product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return next(new CustomError('Product not found', 404));
    }

    // Check if enough stock
    if (product.stock < qty) {
      return next(new CustomError(`Only ${product.stock} items left in stock`, 400));
    }

    // Check if item already exists in user's cart
    let cartItem = await CartItem.findOne({
      where: {
        userId: req.user.id,
        productId
      }
    });

    if (cartItem) {
      // Update quantity
      const newQty = cartItem.quantity + qty;
      if (product.stock < newQty) {
        return next(new CustomError(`Cannot add more. Only ${product.stock} items in stock.`, 400));
      }
      cartItem.quantity = newQty;
      await cartItem.save();
    } else {
      // Create new cart item
      cartItem = await CartItem.create({
        userId: req.user.id,
        productId,
        quantity: qty
      });
    }

    // Fetch complete details with product info for response
    const completeItem = await CartItem.findByPk(cartItem.id, {
      include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl', 'category', 'stock'] }]
    });

    res.status(200).json({
      success: true,
      message: 'Item added to cart',
      data: completeItem
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update cart item quantity
 * @route   PUT /api/cart
 * @access  Private
 * @async
 */
exports.updateCartItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity === undefined) {
      return next(new CustomError('Product ID and quantity are required', 400));
    }

    const qty = Number(quantity);
    if (qty < 1) {
      return next(new CustomError('Quantity must be at least 1', 400));
    }

    // Check if product has enough stock
    const product = await Product.findByPk(productId);
    if (!product) {
      return next(new CustomError('Product not found', 404));
    }

    if (product.stock < qty) {
      return next(new CustomError(`Only ${product.stock} items available in stock`, 400));
    }

    // Find cart item
    const cartItem = await CartItem.findOne({
      where: {
        userId: req.user.id,
        productId
      }
    });

    if (!cartItem) {
      return next(new CustomError('Cart item not found', 404));
    }

    cartItem.quantity = qty;
    await cartItem.save();

    // Fetch complete details
    const completeItem = await CartItem.findByPk(cartItem.id, {
      include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl', 'category', 'stock'] }]
    });

    res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      data: completeItem
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Remove item from cart
 * @route   DELETE /api/cart
 * @access  Private
 * @async
 */
exports.removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return next(new CustomError('Product ID is required', 400));
    }

    const cartItem = await CartItem.findOne({
      where: {
        userId: req.user.id,
        productId
      }
    });

    if (!cartItem) {
      return next(new CustomError('Item not found in cart', 404));
    }

    await cartItem.destroy();

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: { productId }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Clear entire cart
 * @route   DELETE /api/cart/clear
 * @access  Private
 * @async
 */
exports.clearCart = async (req, res, next) => {
  try {
    await CartItem.destroy({
      where: { userId: req.user.id }
    });

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
      data: null
    });
  } catch (error) {
    next(error);
  }
};
