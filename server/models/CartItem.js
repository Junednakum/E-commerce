/**
 * @file CartItem.js
 * @description Sequelize model for CartItem table
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const CartItem = sequelize.define('CartItem', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      isInt: { msg: 'Quantity must be an integer' },
      min: {
        args: [1],
        msg: 'Quantity must be at least 1'
      }
    }
  }
});

module.exports = CartItem;
