import express from 'express';
import {
  getAllTransactions,
  getTransaction,
  createTransaction,
  getTransactionStats
} from '../controllers/transactionController.js';

const router = express.Router();

router.get('/', getAllTransactions);
router.get('/stats', getTransactionStats);
router.get('/:id', getTransaction);
router.post('/', createTransaction);

export default router;
