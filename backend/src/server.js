import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import { connectDB, checkConnection } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import couponRoutes from './routes/couponRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

dotenv.config();

// Connect to Database (failover will happen inside if it cannot reach MongoDB)
connectDB();

const app = express();

// Security HTTP Headers
app.use(helmet());

// Enable CORS
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Request Compression
app.use(compression());

// Body parser
app.use(express.json());

// Dev logging
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate Limiting (100 requests per 1 minute)
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 150,
  message: { success: false, message: 'Too many requests from this IP, please try again after a minute' }
});
app.use('/api', limiter);

// Server Status Check
app.get('/api/status', (req, res) => {
  const isMongo = checkConnection();
  res.status(200).json({
    success: true,
    message: 'System Online',
    database: isMongo ? 'MongoDB Connected' : 'Mock In-Memory DB Mode',
    timestamp: new Date()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/dashboard', dashboardRoutes);

// 404 handler
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('\x1b[35m%s\x1b[0m', `✨ Premium Server Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
