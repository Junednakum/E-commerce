/**
 * @file productController.js
 * @description Product CRUD and filtering controllers
 */

const Product = require('../models/Product');
const CustomError = require('../utils/customError');
const { Op } = require('sequelize');

/**
 * @desc    Get all products (with optional search, category filters)
 * @route   GET /api/products
 * @access  Public
 * @async
 */
exports.getProducts = async (req, res, next) => {
  try {
    const { keyword, category, minPrice, maxPrice } = req.query;

    const whereClause = {};

    // Search keyword
    if (keyword) {
      whereClause.name = {
        [Op.like]: `%${keyword}%`
      };
    }

    // Category filter
    if (category) {
      whereClause.category = category;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) {
        whereClause.price[Op.gte] = Number(minPrice);
      }
      if (maxPrice) {
        whereClause.price[Op.lte] = Number(maxPrice);
      }
    }

    const products = await Product.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      message: 'Products fetched successfully',
      data: products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single product details
 * @route   GET /api/products/:id
 * @access  Public
 * @async
 */
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return next(new CustomError('Product not found', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Product retrieved successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a product (Admin only)
 * @route   POST /api/products
 * @access  Private/Admin
 * @async
 */
exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, imageUrl, category, stock } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      imageUrl,
      category,
      stock
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a product (Admin only)
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 * @async
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return next(new CustomError('Product not found', 404));
    }

    const { name, description, price, imageUrl, category, stock } = req.body;

    await product.update({
      name: name || product.name,
      description: description || product.description,
      price: price !== undefined ? price : product.price,
      imageUrl: imageUrl || product.imageUrl,
      category: category || product.category,
      stock: stock !== undefined ? stock : product.stock
    });

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a product (Admin only)
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 * @async
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return next(new CustomError('Product not found', 404));
    }

    await product.destroy();

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: null
    });
  } catch (error) {
    next(error);
  }
};
