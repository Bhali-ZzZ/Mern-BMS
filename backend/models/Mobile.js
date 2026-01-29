import mongoose from 'mongoose';

const mobileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['Touch Mobile', 'Keypad Mobile'],
    default: 'Touch Mobile'
  },
  // Mobile Phone Stock
  mobileStock: {
    type: Number,
    default: 0,
    min: 0
  },
  mobilePurchasePrice: {
    type: Number,
    default: 0,
    min: 0
  },
  mobileSellingPrice: {
    type: Number,
    default: 0,
    min: 0
  },
  // Tempered Glass Stock
  glassStock: {
    type: Number,
    default: 0,
    min: 0
  },
  glassPurchasePrice: {
    type: Number,
    default: 0,
    min: 0
  },
  glassSellingPrice: {
    type: Number,
    default: 0,
    min: 0
  },
  // Back Cover Stock
  backCoverStock: {
    type: Number,
    default: 0,
    min: 0
  },
  backCoverPurchasePrice: {
    type: Number,
    default: 0,
    min: 0
  },
  backCoverSellingPrice: {
    type: Number,
    default: 0,
    min: 0
  },
  dateAdded: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Mobile = mongoose.model('Mobile', mobileSchema);

export default Mobile;
