import Transaction from '../models/Transaction.js';

// Get all transactions
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.status(200).json({ success: true, data: transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single transaction
export const getTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }
    res.status(200).json({ success: true, data: transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create transaction
export const createTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create(req.body);
    res.status(201).json({ success: true, data: transaction });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get transaction statistics
export const getTransactionStats = async (req, res) => {
  try {
    const totalTransactions = await Transaction.countDocuments();
    const totalProfit = await Transaction.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$profit' }
        }
      }
    ]);

    const depositStats = await Transaction.aggregate([
      {
        $match: { type: 'Deposit' }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' },
          profit: { $sum: '$profit' }
        }
      }
    ]);

    const withdrawStats = await Transaction.aggregate([
      {
        $match: { type: 'Withdraw' }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' },
          profit: { $sum: '$profit' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalTransactions,
        totalProfit: totalProfit[0]?.total || 0,
        deposits: depositStats[0] || { total: 0, profit: 0 },
        withdrawals: withdrawStats[0] || { total: 0, profit: 0 }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
