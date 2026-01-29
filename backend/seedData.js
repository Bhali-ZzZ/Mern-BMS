import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Mobile from './models/Mobile.js';
import Product from './models/Product.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing data...');
    await Mobile.deleteMany({});
    await Product.deleteMany({});
    console.log('✅ Existing data cleared');

    // MOBILE ACCESSORIES - Tempered Glass
    console.log('📱 Adding Tempered Glass...');
    const temperedGlassData = [
      { name: 'Vivo S1', stock: 20 },
      { name: 'Y20', stock: 20 },
      { name: 'Hot 10', stock: 15 },
      { name: 'A54', stock: 15 },
      { name: 'A58', stock: 15 },
      { name: 'HOT12', stock: 15 },
      { name: 'SMART 9', stock: 15 }
    ];

    for (const item of temperedGlassData) {
      await Mobile.create({
        name: item.name,
        type: 'Touch Mobile',
        mobileStock: 0,
        mobilePurchasePrice: 0,
        mobileSellingPrice: 0,
        glassStock: item.stock,
        glassPurchasePrice: 50, // Default price - you can change this
        glassSellingPrice: 100, // Default price - you can change this
        backCoverStock: 0,
        backCoverPurchasePrice: 0,
        backCoverSellingPrice: 0
      });
    }
    console.log(`✅ Added ${temperedGlassData.length} tempered glass entries`);

    // MOBILE ACCESSORIES - Back Covers
    console.log('📱 Adding Back Covers...');
    const backCoverData = [
      { name: 'Vivo S1', stock: 10 },
      { name: 'Vivo Y20', stock: 10 },
      { name: 'Y100', stock: 10 }
    ];

    for (const item of backCoverData) {
      // Check if mobile already exists
      const existingMobile = await Mobile.findOne({ name: item.name });
      
      if (existingMobile) {
        // Update existing mobile with back cover info
        await Mobile.findByIdAndUpdate(existingMobile._id, {
          backCoverStock: item.stock,
          backCoverPurchasePrice: 80, // Default price
          backCoverSellingPrice: 150 // Default price
        });
      } else {
        // Create new mobile entry
        await Mobile.create({
          name: item.name,
          type: 'Touch Mobile',
          mobileStock: 0,
          mobilePurchasePrice: 0,
          mobileSellingPrice: 0,
          glassStock: 0,
          glassPurchasePrice: 0,
          glassSellingPrice: 0,
          backCoverStock: item.stock,
          backCoverPurchasePrice: 80, // Default price
          backCoverSellingPrice: 150 // Default price
        });
      }
    }
    console.log(`✅ Added ${backCoverData.length} back cover entries`);

    // GENERAL ACCESSORIES
    console.log('🔌 Adding Accessories...');
    const accessories = [
      { name: 'C-Type Cables', category: 'Accessories', subCategory: 'Cables', stock: 30, purchasePrice: 50, sellingPrice: 100 },
      { name: 'Simple Cables', category: 'Accessories', subCategory: 'Cables', stock: 50, purchasePrice: 30, sellingPrice: 70 },
      { name: 'Pin Cable (Nokia)', category: 'Accessories', subCategory: 'Cables', stock: 20, purchasePrice: 40, sellingPrice: 80 },
      { name: 'iPhone Cable', category: 'Accessories', subCategory: 'Cables', stock: 30, purchasePrice: 100, sellingPrice: 200 },
      { name: 'Handfrees', category: 'Accessories', subCategory: 'Audio', stock: 30, purchasePrice: 50, sellingPrice: 120 },
      { name: 'Earbuds (Imported)', category: 'Accessories', subCategory: 'Audio', stock: 5, purchasePrice: 300, sellingPrice: 600 },
      { name: 'Earbuds (Box)', category: 'Accessories', subCategory: 'Audio', stock: 7, purchasePrice: 200, sellingPrice: 400 },
      { name: 'Connectors', category: 'Accessories', subCategory: 'Adapters', stock: 15, purchasePrice: 30, sellingPrice: 60 },
      { name: 'OTG\'s', category: 'Accessories', subCategory: 'Adapters', stock: 10, purchasePrice: 50, sellingPrice: 100 }
    ];

    await Product.insertMany(accessories);
    console.log(`✅ Added ${accessories.length} accessories`);

    // USB DRIVES
    console.log('💾 Adding USB Drives...');
    const usbDrives = [
      { name: 'USB 4GB', category: 'Storage', subCategory: 'USB', stock: 4, purchasePrice: 200, sellingPrice: 350 },
      { name: 'USB 8GB', category: 'Storage', subCategory: 'USB', stock: 3, purchasePrice: 300, sellingPrice: 500 },
      { name: 'USB 16GB', category: 'Storage', subCategory: 'USB', stock: 5, purchasePrice: 400, sellingPrice: 650 },
      { name: 'USB 32GB', category: 'Storage', subCategory: 'USB', stock: 4, purchasePrice: 600, sellingPrice: 900 },
      { name: 'USB 64GB', category: 'Storage', subCategory: 'USB', stock: 2, purchasePrice: 1000, sellingPrice: 1500 }
    ];

    await Product.insertMany(usbDrives);
    console.log(`✅ Added ${usbDrives.length} USB drives`);

    // MEMORY CARDS
    console.log('💳 Adding Memory Cards...');
    const memoryCards = [
      { name: 'Memory Card 2GB', category: 'Storage', subCategory: 'Memory Card', stock: 6, purchasePrice: 150, sellingPrice: 300 },
      { name: 'Memory Card 4GB', category: 'Storage', subCategory: 'Memory Card', stock: 4, purchasePrice: 200, sellingPrice: 400 },
      { name: 'Memory Card 8GB', category: 'Storage', subCategory: 'Memory Card', stock: 6, purchasePrice: 300, sellingPrice: 550 },
      { name: 'Memory Card 16GB', category: 'Storage', subCategory: 'Memory Card', stock: 6, purchasePrice: 500, sellingPrice: 800 },
      { name: 'Memory Card 32GB', category: 'Storage', subCategory: 'Memory Card', stock: 7, purchasePrice: 800, sellingPrice: 1200 }
    ];

    await Product.insertMany(memoryCards);
    console.log(`✅ Added ${memoryCards.length} memory cards`);

    // CHARGERS
    console.log('🔌 Adding Chargers...');
    const chargers = [
      { name: 'C-Type Charger (For Touch)', category: 'Chargers', subCategory: 'Touch Chargers', stock: 10, purchasePrice: 150, sellingPrice: 300 },
      { name: 'Simple Charger (For Touch)', category: 'Chargers', subCategory: 'Touch Chargers', stock: 15, purchasePrice: 120, sellingPrice: 250 },
      { name: 'Simple Charger (For Keypad)', category: 'Chargers', subCategory: 'Keypad Chargers', stock: 20, purchasePrice: 80, sellingPrice: 150 },
      { name: 'Adapter (Without Cable)', category: 'Chargers', subCategory: 'Adapters', stock: 25, purchasePrice: 100, sellingPrice: 200 },
      { name: 'Car Adapter Charger', category: 'Chargers', subCategory: 'Car Chargers', stock: 20, purchasePrice: 200, sellingPrice: 400 }
    ];

    await Product.insertMany(chargers);
    console.log(`✅ Added ${chargers.length} chargers`);

    // Summary
    const totalMobiles = await Mobile.countDocuments();
    const totalProducts = await Product.countDocuments();

    console.log('\n📊 SEED SUMMARY:');
    console.log(`✅ Total Mobile Entries: ${totalMobiles}`);
    console.log(`✅ Total Products: ${totalProducts}`);
    console.log(`✅ Grand Total: ${totalMobiles + totalProducts} items`);
    console.log('\n🎉 Database seeded successfully!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
