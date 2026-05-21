/**
 * @file orderController.js
 * @description Controller for handling order creation, user orders, and admin order management
 */

const { Order, OrderItem, CartItem, Product, User } = require('../models');
const { sequelize } = require('../config/db');
const CustomError = require('../utils/customError');

/**
 * @desc    Create new order
 * @route   POST /api/orders
 * @access  Private
 * @async
 */
exports.createOrder = async (req, res, next) => {
  // Start a transaction to ensure all db changes succeed or fail together
  const transaction = await sequelize.transaction();

  try {
    const { shippingAddress, items } = req.body;

    if (!shippingAddress) {
      return next(new CustomError('Shipping address is required', 400));
    }

    let orderItemsData = [];
    let totalAmount = 0;

    // Case 1: Items are passed directly in body (e.g., direct checkout)
    // Case 2: Items are fetched from the user's persisted DB cart
    if (items && items.length > 0) {
      orderItemsData = items;
    } else {
      const dbCartItems = await CartItem.findAll({
        where: { userId: req.user.id },
        include: [Product]
      });

      if (dbCartItems.length === 0) {
        await transaction.rollback();
        return next(new CustomError('Your cart is empty', 400));
      }

      orderItemsData = dbCartItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.Product.price
      }));
    }

    // Validate stock and compute total amount
    for (const item of orderItemsData) {
      const product = await Product.findByPk(item.productId, { transaction });
      if (!product) {
        await transaction.rollback();
        return next(new CustomError(`Product not found with ID: ${item.productId}`, 404));
      }

      if (product.stock < item.quantity) {
        await transaction.rollback();
        return next(new CustomError(`Insufficient stock for product: ${product.name}`, 400));
      }

      // Compute total
      item.price = product.price; // use real database price to prevent price tampering
      totalAmount += product.price * item.quantity;
    }

    // Create the Order
    const order = await Order.create({
      userId: req.user.id,
      totalAmount,
      shippingAddress,
      paymentStatus: 'pending',
      status: 'pending'
    }, { transaction });

    // Create Order Items and update product stock
    for (const item of orderItemsData) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      }, { transaction });

      // Decrement product stock
      const product = await Product.findByPk(item.productId, { transaction });
      product.stock -= item.quantity;
      await product.save({ transaction });
    }

    // Clear the cart if order was created successfully
    await CartItem.destroy({
      where: { userId: req.user.id },
      transaction
    });

    // Commit transaction
    await transaction.commit();

    // Fetch full order to return
    const completeOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl'] }]
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: completeOrder
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

/**
 * @desc    Get logged in user orders
 * @route   GET /api/orders/mine
 * @access  Private
 * @async
 */
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      message: 'Orders retrieved successfully',
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single order by ID
 * @route   GET /api/orders/:id
 * @access  Private
 * @async
 */
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl'] }]
        }
      ]
    });

    if (!order) {
      return next(new CustomError('Order not found', 404));
    }

    // Prevent users from viewing other users' orders (unless admin)
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return next(new CustomError('Not authorized to view this order', 403));
    }

    res.status(200).json({
      success: true,
      message: 'Order retrieved successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all orders (Admin only)
 * @route   GET /api/orders
 * @access  Private/Admin
 * @async
 */
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      message: 'All orders retrieved successfully',
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update order status (Admin only)
 * @route   PUT /api/orders/:id
 * @access  Private/Admin
 * @async
 */
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return next(new CustomError('Order not found', 404));
    }

    const { status, paymentStatus } = req.body;

    if (status) {
      order.status = status;
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }

    await order.save();

    const completeOrder = await Order.findByPk(order.id, {
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ['id', 'name', 'price', 'imageUrl'] }]
        }
      ]
    });

    res.status(200).json({
      success: true,
      message: 'Order updated successfully',
      data: completeOrder
    });
  } catch (error) {
    next(error);
  }
};
