import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  // System Settings
  const [settings, setSettings] = useState({
    depositProfitPer1000: 10,
    withdrawProfitPer1000: 20,
    lowStockThreshold: 5,
    shopName: "Bilal Mobile Shop",
  });

  // Mobile Models Database
  const [mobileModels, setMobileModels] = useState([
    {
      id: 1,
      name: "Samsung A54",
      type: "Touch Mobile",
      mobileStock: 5,
      mobilePurchasePrice: 45000,
      mobileSellingPrice: 52000,
      glassStock: 15,
      glassPurchasePrice: 100,
      glassSellingPrice: 180,
      backCoverStock: 20,
      backCoverPurchasePrice: 150,
      backCoverSellingPrice: 250,
      dateAdded: "2025-10-01",
    },
    {
      id: 2,
      name: "iPhone 13",
      type: "Touch Mobile",
      mobileStock: 3,
      mobilePurchasePrice: 120000,
      mobileSellingPrice: 135000,
      glassStock: 8,
      glassPurchasePrice: 200,
      glassSellingPrice: 350,
      backCoverStock: 12,
      backCoverPurchasePrice: 300,
      backCoverSellingPrice: 500,
      dateAdded: "2025-10-02",
    },
    {
      id: 3,
      name: "Vivo Y21",
      type: "Touch Mobile",
      mobileStock: 8,
      mobilePurchasePrice: 28000,
      mobileSellingPrice: 32000,
      glassStock: 3,
      glassPurchasePrice: 80,
      glassSellingPrice: 150,
      backCoverStock: 18,
      backCoverPurchasePrice: 120,
      backCoverSellingPrice: 200,
      dateAdded: "2025-10-03",
    },
    {
      id: 4,
      name: "Nokia 106",
      type: "Keypad Mobile",
      mobileStock: 12,
      mobilePurchasePrice: 3500,
      mobileSellingPrice: 4200,
      glassStock: 0,
      glassPurchasePrice: 0,
      glassSellingPrice: 0,
      backCoverStock: 25,
      backCoverPurchasePrice: 80,
      backCoverSellingPrice: 150,
      dateAdded: "2025-10-04",
    },
  ]);

  // General Products (non-mobile specific)
  const [products, setProducts] = useState([
    // Cables
    {
      id: 1,
      name: "USB Type-C Cable",
      category: "Cables",
      subCategory: "Type-C",
      purchasePrice: 150,
      sellingPrice: 250,
      stock: 45,
      dateAdded: "2025-10-01",
    },
    {
      id: 2,
      name: "Simple Cable (Micro USB)",
      category: "Cables",
      subCategory: "Micro USB",
      purchasePrice: 100,
      sellingPrice: 180,
      stock: 38,
      dateAdded: "2025-10-02",
    },
    {
      id: 3,
      name: "iPhone Lightning Cable",
      category: "Cables",
      subCategory: "iPhone",
      purchasePrice: 200,
      sellingPrice: 350,
      stock: 22,
      dateAdded: "2025-10-03",
    },
    // Audio
    {
      id: 4,
      name: "Wireless Earbuds",
      category: "Audio",
      subCategory: "Earbuds",
      purchasePrice: 800,
      sellingPrice: 1200,
      stock: 28,
      dateAdded: "2025-10-05",
    },
    {
      id: 5,
      name: "Handsfree (Wired)",
      category: "Audio",
      subCategory: "Handsfree",
      purchasePrice: 150,
      sellingPrice: 250,
      stock: 40,
      dateAdded: "2025-10-06",
    },
    {
      id: 6,
      name: "AirPods Pro",
      category: "Audio",
      subCategory: "AirPods",
      purchasePrice: 1500,
      sellingPrice: 2200,
      stock: 8,
      dateAdded: "2025-10-07",
    },
    // Chargers
    {
      id: 7,
      name: "Fast Charger 33W",
      category: "Chargers",
      subCategory: "Fast Charger",
      purchasePrice: 500,
      sellingPrice: 800,
      stock: 18,
      dateAdded: "2025-10-12",
    },
    {
      id: 8,
      name: "Normal Charger 5W",
      category: "Chargers",
      subCategory: "Normal Charger",
      purchasePrice: 200,
      sellingPrice: 350,
      stock: 25,
      dateAdded: "2025-10-13",
    },
    {
      id: 9,
      name: "iPhone Charger 20W",
      category: "Chargers",
      subCategory: "iPhone Charger",
      purchasePrice: 600,
      sellingPrice: 950,
      stock: 12,
      dateAdded: "2025-10-14",
    },
    // Connectors & OTG
    {
      id: 10,
      name: "OTG Adapter",
      category: "Accessories",
      subCategory: "OTG",
      purchasePrice: 100,
      sellingPrice: 180,
      stock: 30,
      dateAdded: "2025-10-08",
    },
    {
      id: 11,
      name: "Type-C to iPhone Connector",
      category: "Accessories",
      subCategory: "Connector",
      purchasePrice: 150,
      sellingPrice: 280,
      stock: 20,
      dateAdded: "2025-10-09",
    },
    {
      id: 12,
      name: "Type-C to Micro USB Connector",
      category: "Accessories",
      subCategory: "Connector",
      purchasePrice: 120,
      sellingPrice: 220,
      stock: 15,
      dateAdded: "2025-10-10",
    },
    // Power Banks
    {
      id: 13,
      name: "Power Bank 10000mAh",
      category: "Power Banks",
      subCategory: "10000mAh",
      purchasePrice: 900,
      sellingPrice: 1400,
      stock: 12,
      dateAdded: "2025-10-16",
    },
    {
      id: 14,
      name: "Power Bank 20000mAh",
      category: "Power Banks",
      subCategory: "20000mAh",
      purchasePrice: 1500,
      sellingPrice: 2200,
      stock: 6,
      dateAdded: "2025-10-17",
    },
    // Keypad Mobiles
    {
      id: 15,
      name: "Nokia 106 Keypad Mobile",
      category: "Mobile Phones",
      subCategory: "Keypad",
      purchasePrice: 2500,
      sellingPrice: 3500,
      stock: 8,
      dateAdded: "2025-10-17",
    },
    {
      id: 16,
      name: "Nokia 110 Keypad Mobile",
      category: "Mobile Phones",
      subCategory: "Keypad",
      purchasePrice: 3000,
      sellingPrice: 4200,
      stock: 5,
      dateAdded: "2025-10-18",
    },
  ]);

  // Dummy Sales Data (updated for new structure)
  const [sales, setSales] = useState([
    {
      id: 1,
      productType: "general", // or "mobile-glass" or "mobile-cover"
      productName: "USB Type-C Cable",
      mobileModel: null,
      quantity: 5,
      salePrice: 250,
      profit: 500,
      date: "2025-10-18",
    },
    {
      id: 2,
      productType: "general",
      productName: "Wireless Earbuds",
      mobileModel: null,
      quantity: 2,
      salePrice: 1200,
      profit: 800,
      date: "2025-10-18",
    },
    {
      id: 3,
      productType: "mobile-glass",
      productName: "Tempered Glass",
      mobileModel: "Samsung A54",
      quantity: 3,
      salePrice: 180,
      profit: 240,
      date: "2025-10-19",
    },
    {
      id: 4,
      productType: "mobile-cover",
      productName: "Back Cover",
      mobileModel: "iPhone 13",
      quantity: 2,
      salePrice: 500,
      profit: 400,
      date: "2025-10-19",
    },
    {
      id: 5,
      productType: "general",
      productName: "Fast Charger 33W",
      mobileModel: null,
      quantity: 3,
      salePrice: 800,
      profit: 900,
      date: "2025-10-19",
    },
  ]);

  // Dummy Transactions Data
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: "Deposit",
      service: "JazzCash",
      amount: 5000,
      profit: 50,
      date: "2025-10-17",
    },
    {
      id: 2,
      type: "Withdraw",
      service: "Easypaisa",
      amount: 3000,
      profit: 60,
      date: "2025-10-18",
    },
    {
      id: 3,
      type: "Deposit",
      service: "Bank",
      amount: 10000,
      profit: 100,
      date: "2025-10-18",
    },
    {
      id: 4,
      type: "Withdraw",
      service: "JazzCash",
      amount: 7000,
      profit: 140,
      date: "2025-10-19",
    },
    {
      id: 5,
      type: "Deposit",
      service: "Easypaisa",
      amount: 2000,
      profit: 20,
      date: "2025-10-19",
    },
  ]);

  // Calculate total profit from products
  const getTotalProductProfit = () => {
    return sales.reduce((total, sale) => total + sale.profit, 0);
  };

  // Calculate total profit from transactions
  const getTotalTransactionProfit = () => {
    return transactions.reduce((total, trans) => total + trans.profit, 0);
  };

  // Calculate total profit
  const getTotalProfit = () => {
    return getTotalProductProfit() + getTotalTransactionProfit();
  };

  // Calculate total stock value (general products + mobile accessories)
  const getTotalStockValue = () => {
    const generalProductsValue = products.reduce(
      (total, product) => total + product.purchasePrice * product.stock,
      0
    );
    const mobileGlassValue = mobileModels.reduce(
      (total, mobile) => total + mobile.glassPurchasePrice * mobile.glassStock,
      0
    );
    const mobileCoversValue = mobileModels.reduce(
      (total, mobile) =>
        total + mobile.backCoverPurchasePrice * mobile.backCoverStock,
      0
    );
    return generalProductsValue + mobileGlassValue + mobileCoversValue;
  };

  // Get low stock products (stock < 5)
  const getLowStockProducts = () => {
    const lowStockGeneral = products.filter((product) => product.stock < 5);
    const lowStockMobiles = mobileModels.filter(
      (mobile) => mobile.glassStock < 5 || mobile.backCoverStock < 5
    );
    return { general: lowStockGeneral, mobiles: lowStockMobiles };
  };

  // Calculate profit for deposit/withdraw (using configurable rates)
  const calculateTransactionProfit = (type, amount) => {
    const profitPer1000 = type === "deposit" ? settings.depositProfitPer1000 : settings.withdrawProfitPer1000;
    const multiplier = Math.ceil(amount / 1000);
    return profitPer1000 * multiplier;
  };

  // Update settings
  const updateSettings = (newSettings) => {
    setSettings({ ...settings, ...newSettings });
  };

  // Add new product
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: products.length + 1,
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setProducts([...products, newProduct]);
  };

  // Update product
  const updateProduct = (id, updatedProduct) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, ...updatedProduct } : product
      )
    );
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  // Add new sale (updated for new structure)
  const addSale = (sale) => {
    const newSale = {
      ...sale,
      id: sales.length + 1,
      date: new Date().toISOString().split("T")[0],
    };
    setSales([...sales, newSale]);

    // Update stock based on product type
    if (sale.productType === "general") {
      const product = products.find((p) => p.name === sale.productName);
      if (product) {
        updateProduct(product.id, { stock: product.stock - sale.quantity });
      }
    } else if (sale.productType === "mobile-phone") {
      const mobile = mobileModels.find((m) => m.name === sale.mobileModel);
      if (mobile) {
        updateMobile(mobile.id, {
          mobileStock: mobile.mobileStock - sale.quantity,
        });
      }
    } else if (sale.productType === "mobile-glass") {
      const mobile = mobileModels.find((m) => m.name === sale.mobileModel);
      if (mobile) {
        updateMobile(mobile.id, {
          glassStock: mobile.glassStock - sale.quantity,
        });
      }
    } else if (sale.productType === "mobile-cover") {
      const mobile = mobileModels.find((m) => m.name === sale.mobileModel);
      if (mobile) {
        updateMobile(mobile.id, {
          backCoverStock: mobile.backCoverStock - sale.quantity,
        });
      }
    }
  };

  // Add new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: transactions.length + 1,
      date: new Date().toISOString().split("T")[0],
    };
    setTransactions([...transactions, newTransaction]);
  };

  // Mobile Management Functions
  const addMobile = (mobile) => {
    const newMobile = {
      ...mobile,
      id: mobileModels.length + 1,
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setMobileModels([...mobileModels, newMobile]);
  };

  const updateMobile = (id, updatedMobile) => {
    setMobileModels(
      mobileModels.map((mobile) =>
        mobile.id === id ? { ...mobile, ...updatedMobile } : mobile
      )
    );
  };

  const deleteMobile = (id) => {
    setMobileModels(mobileModels.filter((mobile) => mobile.id !== id));
  };

  const value = {
    products,
    mobileModels,
    sales,
    transactions,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    addMobile,
    updateMobile,
    deleteMobile,
    addSale,
    addTransaction,
    updateSettings,
    getTotalProductProfit,
    getTotalTransactionProfit,
    getTotalProfit,
    getTotalStockValue,
    getLowStockProducts,
    calculateTransactionProfit,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;