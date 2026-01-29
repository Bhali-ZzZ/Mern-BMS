import Sale from '../models/Sale.js';
import Product from '../models/Product.js';
import Mobile from '../models/Mobile.js';

// Get all sales
export const getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find().sort({ date: -1 });
    res.status(200).json({ success: true, data: sales });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single sale
export const getSale = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) {
      return res.status(404).json({ success: false, message: 'Sale not found' });
    }
    res.status(200).json({ success: true, data: sale });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create sale (with automatic stock update)
export const createSale = async (req, res) => {
  try {
    const { productType, productName, mobileModel, quantity } = req.body;

    // Update stock based on product type
    if (productType === 'general') {
      const product = await Product.findOne({ name: productName });
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      if (product.stock < quantity) {
        return res.status(400).json({ success: false, message: 'Insufficient stock' });
      }
      product.stock -= quantity;
      await product.save();
    } else if (productType === 'mobile-phone') {
      const mobile = await Mobile.findOne({ name: mobileModel });
      if (!mobile) {
        return res.status(404).json({ success: false, message: 'Mobile not found' });
      }
      if (mobile.mobileStock < quantity) {
        return res.status(400).json({ success: false, message: 'Insufficient mobile stock' });
      }
      mobile.mobileStock -= quantity;
      await mobile.save();
    } else if (productType === 'mobile-glass') {
      const mobile = await Mobile.findOne({ name: mobileModel });
      if (!mobile) {
        return res.status(404).json({ success: false, message: 'Mobile not found' });
      }
      if (mobile.glassStock < quantity) {
        return res.status(400).json({ success: false, message: 'Insufficient glass stock' });
      }
      mobile.glassStock -= quantity;
      await mobile.save();
    } else if (productType === 'mobile-cover') {
      const mobile = await Mobile.findOne({ name: mobileModel });
      if (!mobile) {
        return res.status(404).json({ success: false, message: 'Mobile not found' });
      }
      if (mobile.backCoverStock < quantity) {
        return res.status(400).json({ success: false, message: 'Insufficient cover stock' });
      }
      mobile.backCoverStock -= quantity;
      await mobile.save();
    }

    // Create the sale
    const sale = await Sale.create(req.body);
    res.status(201).json({ success: true, data: sale });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get sales statistics
export const getSalesStats = async (req, res) => {
  try {
    const totalSales = await Sale.countDocuments();
    const totalRevenue = await Sale.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: { $multiply: ['$salePrice', '$quantity'] } }
        }
      }
    ]);
    const totalProfit = await Sale.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$profit' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalSales,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalProfit: totalProfit[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
