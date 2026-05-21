/**
 * @file db.js
 * @description Database connection configuration using Sequelize ORM
 */

const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');

dotenv.config();

const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT || 3306;
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbName = process.env.DB_NAME || 'e-commarce';

/**
 * Sequelize connection instance
 * @type {Sequelize}
 */
const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'mysql',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  define: {
    timestamps: true,
    underscored: true // camelCase fields in JS will map to snake_case in tables
  }
});

/**
 * Connects and authenticates with MySQL database
 * @async
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    // Proactively create the database if it doesn't exist
    const connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    await connection.end();

    // Authenticate Sequelize connection
    await sequelize.authenticate();
    console.log('MySQL Database connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  connectDB
};
