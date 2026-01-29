import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import mobileRoutes from './routes/mobileRoutes.js';
import saleRoutes from './routes/saleRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import authMiddleware from './middlewares/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 4000;

// For __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// API Routes
app.get('/api', (req, res) => {
  res.send('Welcome to Bilal Mobile Shop Backend API!');
});

// Auth routes (public)
app.use('/api/auth', authRoutes);

// Protected routes
app.use('/api/products', authMiddleware, productRoutes);
app.use('/api/mobiles', authMiddleware, mobileRoutes);
app.use('/api/sales', authMiddleware, saleRoutes);
app.use('/api/transactions', authMiddleware, transactionRoutes);
app.use('/api/settings', authMiddleware, settingsRoutes);
app.use('/api/categories', authMiddleware, categoryRoutes);

// Serve frontend build
app.use(express.static(path.join(__dirname, 'frontend', 'build')));

// Fallback route using regex (works in all Express versions)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'build', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
