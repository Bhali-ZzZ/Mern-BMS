import mongoose from 'mongoose';
import 'dotenv/config';
import Category from './models/Category.js';

const seedCategories = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('MongoDB connected');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');

    // Default categories
    const defaultCategories = [
      {
        name: 'Cables',
        subCategories: ['Type-C', 'Micro USB', 'iPhone Lightning', 'Other']
      },
      {
        name: 'Chargers',
        subCategories: ['Fast Charger', 'Normal Charger', 'iPhone Charger', 'Wireless Charger', 'Other']
      },
      {
        name: 'Audio',
        subCategories: ['Earbuds', 'Handsfree', 'AirPods', 'Bluetooth Speaker', 'Other']
      },
      {
        name: 'Accessories',
        subCategories: ['OTG', 'Connector', 'Phone Holder', 'Ring Holder', 'Other']
      },
      {
        name: 'Power Banks',
        subCategories: ['5000mAh', '10000mAh', '20000mAh', '30000mAh', 'Other']
      },
      {
        name: 'Mobile Phones',
        subCategories: ['Keypad', 'Touch', 'Other']
      },
      {
        name: 'Other',
        subCategories: ['General']
      }
    ];

    // Insert categories
    await Category.insertMany(defaultCategories);
    console.log(`✅ Added ${defaultCategories.length} default categories`);

    console.log('\n✨ Category seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();
