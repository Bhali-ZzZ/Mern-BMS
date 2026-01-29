import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  shopName: {
    type: String,
    default: 'Bilal Mobile Shop'
  },
  depositProfitPer1000: {
    type: Number,
    default: 10,
    min: 0
  },
  withdrawProfitPer1000: {
    type: Number,
    default: 20,
    min: 0
  },
  lowStockThreshold: {
    type: Number,
    default: 5,
    min: 0
  }
}, {
  timestamps: true
});

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;
