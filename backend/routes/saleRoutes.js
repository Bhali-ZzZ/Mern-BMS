import express from 'express';
import {
  getAllSales,
  getSale,
  createSale,
  getSalesStats
} from '../controllers/saleController.js';

const router = express.Router();

router.get('/', getAllSales);
router.get('/stats', getSalesStats);
router.get('/:id', getSale);
router.post('/', createSale);

export default router;
