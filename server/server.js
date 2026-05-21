/**
 * @file server.js
 * @description Application entry point, Express server setup, database synchronization, and data seeding
 */

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import database configurations & models
const { connectDB, sequelize } = require('./config/db');
const models = require('./models'); // imports and initializes all relationships

// Import routing modules
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

// Import middlewares
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// --- GLOBAL MIDDLEWARES ---
app.use(helmet()); // Secure HTTP headers
app.use(morgan('dev')); // Request logging
app.use(cookieParser()); // Cookie parsing for JWT refreshes

// CORS Configuration
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(cors({
  origin: allowedOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- ROUTE MOUNTING ---
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);

// Simple Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'E-commerce API is healthy and running.'
  });
});

// --- ERROR HANDLING MIDDLEWARE ---
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

/**
 * Seeds initial catalog data if database has no products
 * @async
 * @returns {Promise<void>}
 */
const seedData = async () => {
  try {
    const productCount = await models.Product.count();
    if (productCount === 0) {
      console.log('Seeding initial premium products to the database...');
      await models.Product.bulkCreate([
        {
          name: 'Chronograph Classic Leather Watch',
          description: 'A beautiful timepiece featuring a stainless steel bezel, premium brown leather strap, and Japanese quartz movement. Built for executive style and high-end durability.',
          price: 299.99,
          imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=600',
          category: 'Accessories',
          stock: 25,
          rating: 4.8
        },
        {
          name: 'AcousticPro Wireless ANC Headphones',
          description: 'Immersive audio with hybrid active noise cancellation, deep punchy bass, and 45-hour playback. Crafted with memory-foam earcups for all-day comfort.',
          price: 349.99,
          imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
          category: 'Electronics',
          stock: 15,
          rating: 4.7
        },
        {
          name: 'Polarized Aviator Sunglasses',
          description: 'Ultra-lightweight golden alloy frames combined with scratch-resistant green polarized lenses. Complete UV400 protection with unmatched outdoor clarity.',
          price: 149.50,
          imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600',
          category: 'Accessories',
          stock: 40,
          rating: 4.5
        },
        {
          name: 'Apex Pro Mechanical Keyboard',
          description: 'Anodized aluminum frame packed with ultra-fast linear mechanical switches, per-key RGB backlighting, and a comfortable magnetic wrist rest. Ideal for professionals and gamers.',
          price: 189.99,
          imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600',
          category: 'Electronics',
          stock: 30,
          rating: 4.9
        },
        {
          name: 'Minimalist Ergonomic Office Chair',
          description: 'High-back mesh design with adjustable lumbar support, 3D armrests, and synchro-tilt mechanism. Engineered to support your posture during long, focused working sessions.',
          price: 499.00,
          imageUrl: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=600',
          category: 'Furniture',
          stock: 10,
          rating: 4.6
        },
        {
          name: 'Sandalwood & Amber Soy Candle Set',
          description: 'Hand-poured 100% natural soy wax candles in amber glass jars. Delivers a calming earthy fragrance with over 60 hours of total soot-free burn time.',
          price: 45.00,
          imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=600',
          category: 'Home Decor',
          stock: 50,
          rating: 4.4
        }
      ]);
      console.log('Premium products successfully seeded!');
    }
  } catch (error) {
    console.error('Error seeding product data:', error.message);
  }
};

/**
 * Initializes database connection, syncs tables, seeds data, and starts listening
 * @async
 */
const startServer = async () => {
  try {
    // 1. Connect to Database
    await connectDB();

    // 2. Synchronize Sequelize Models (creates/updates tables based on schemas)
    // Using alter: true in development to sync database updates safely
    await sequelize.sync({ alter: true });
    console.log('All MySQL models synchronized successfully.');

    // 3. Seed sample premium catalog data if empty
    await seedData();

    // 4. Start HTTP Server
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to initialize server:', error);
    process.exit(1);
  }
};

startServer();
