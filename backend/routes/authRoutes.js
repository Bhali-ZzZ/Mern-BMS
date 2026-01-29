import express from 'express';
import { login, verifyToken } from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

// Login route (no authentication required)
router.post('/login', login);

// Verify token route (requires authentication)
router.get('/verify', authMiddleware, verifyToken);

export default router;
