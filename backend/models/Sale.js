import mongoose from 'mongoose';

const saleSchema = new mongoose.Schema({
  productType: {
    type: String,
    enum: ['general', 'mobile-phone', 'mobile-glass', 'mobile-cover'],
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  mobileModel: {
    type: String,
    default: null
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  salePrice: {
    type: Number,
    required: true,
    min: 0
  },
  profit: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate total amount
saleSchema.virtual('totalAmount').get(function() {
  return this.salePrice * this.quantity;
});

const Sale = mongoose.model('Sale', saleSchema);

export default Sale;
