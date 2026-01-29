import { createContext, useState, useEffect } from "react";
import { productAPI, mobileAPI, saleAPI, transactionAPI, settingsAPI, categoryAPI } from "../services/api";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  // State
  const [products, setProducts] = useState([]);
  const [mobileModels, setMobileModels] = useState([]);
  const [sales, setSales] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState({
    depositProfitPer1000: 10,
    withdrawProfitPer1000: 20,
    lowStockThreshold: 5,
    shopName: "Bilal Mobile Shop",
  });
  const [loading, setLoading] = useState(true);

  // Fetch all data on component mount
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        fetchProducts(),
        fetchMobiles(),
        fetchSales(),
        fetchTransactions(),
        fetchSettings(),
        fetchCategories(),
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load data from server");
    } finally {
      setLoading(false);
    }
  };

  // ============ PRODUCTS ============
  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll();
      const productsWithId = response.data.data.map((product) => ({
        ...product,
        id: product._id,
        dateAdded: new Date(product.dateAdded).toISOString().split('T')[0],
      }));
      setProducts(productsWithId);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const addProduct = async (product) => {
    try {
      const response = await productAPI.create(product);
      const newProduct = {
        ...response.data.data,
        id: response.data.data._id,
        dateAdded: new Date(response.data.data.dateAdded).toISOString().split('T')[0],
      };
      setProducts([...products, newProduct]);
      toast.success("Product added successfully!");
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error(error.response?.data?.message || "Failed to add product");
    }
  };

  const updateProduct = async (id, updatedProduct) => {
    try {
      const response = await productAPI.update(id, updatedProduct);
      const updated = {
        ...response.data.data,
        id: response.data.data._id,
        dateAdded: new Date(response.data.data.dateAdded).toISOString().split('T')[0],
      };
      setProducts(products.map((p) => (p.id === id ? updated : p)));
      toast.success("Product updated successfully!");
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error(error.response?.data?.message || "Failed to update product");
    }
  };

  const deleteProduct = async (id) => {
    try {
      await productAPI.delete(id);
      setProducts(products.filter((p) => p.id !== id));
      toast.success("Product deleted successfully!");
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  };

  // ============ MOBILES ============
  const fetchMobiles = async () => {
    try {
      const response = await mobileAPI.getAll();
      const mobilesWithId = response.data.data.map((mobile) => ({
        ...mobile,
        id: mobile._id,
        dateAdded: new Date(mobile.dateAdded).toISOString().split('T')[0],
      }));
      setMobileModels(mobilesWithId);
    } catch (error) {
      console.error("Error fetching mobiles:", error);
    }
  };

  const addMobile = async (mobile) => {
    try {
      const response = await mobileAPI.create(mobile);
      const newMobile = {
        ...response.data.data,
        id: response.data.data._id,
        dateAdded: new Date(response.data.data.dateAdded).toISOString().split('T')[0],
      };
      setMobileModels([...mobileModels, newMobile]);
      toast.success("Mobile added successfully!");
    } catch (error) {
      console.error("Error adding mobile:", error);
      toast.error(error.response?.data?.message || "Failed to add mobile");
    }
  };

  const updateMobile = async (id, updatedMobile) => {
    try {
      const response = await mobileAPI.update(id, updatedMobile);
      const updated = {
        ...response.data.data,
        id: response.data.data._id,
        dateAdded: new Date(response.data.data.dateAdded).toISOString().split('T')[0],
      };
      setMobileModels(mobileModels.map((m) => (m.id === id ? updated : m)));
      toast.success("Mobile updated successfully!");
    } catch (error) {
      console.error("Error updating mobile:", error);
      toast.error(error.response?.data?.message || "Failed to update mobile");
    }
  };

  const deleteMobile = async (id) => {
    try {
      await mobileAPI.delete(id);
      setMobileModels(mobileModels.filter((m) => m.id !== id));
      toast.success("Mobile deleted successfully!");
    } catch (error) {
      console.error("Error deleting mobile:", error);
      toast.error(error.response?.data?.message || "Failed to delete mobile");
    }
  };

  // ============ SALES ============
  const fetchSales = async () => {
    try {
      const response = await saleAPI.getAll();
      const salesWithId = response.data.data.map((sale) => ({
        ...sale,
        id: sale._id,
        date: new Date(sale.date).toISOString().split('T')[0],
      }));
      setSales(salesWithId);
    } catch (error) {
      console.error("Error fetching sales:", error);
    }
  };

  const addSale = async (sale) => {
    try {
      const response = await saleAPI.create(sale);
      const newSale = {
        ...response.data.data,
        id: response.data.data._id,
        date: new Date(response.data.data.date).toISOString().split('T')[0],
      };
      setSales([...sales, newSale]);
      
      // Refresh products and mobiles to reflect updated stock
      await fetchProducts();
      await fetchMobiles();
      
      toast.success("Sale recorded successfully!");
    } catch (error) {
      console.error("Error adding sale:", error);
      toast.error(error.response?.data?.message || "Failed to record sale");
    }
  };

  // ============ TRANSACTIONS ============
  const fetchTransactions = async () => {
    try {
      const response = await transactionAPI.getAll();
      const transactionsWithId = response.data.data.map((transaction) => ({
        ...transaction,
        id: transaction._id,
        date: new Date(transaction.date).toISOString().split('T')[0],
      }));
      setTransactions(transactionsWithId);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  const addTransaction = async (transaction) => {
    try {
      const response = await transactionAPI.create(transaction);
      const newTransaction = {
        ...response.data.data,
        id: response.data.data._id,
        date: new Date(response.data.data.date).toISOString().split('T')[0],
      };
      setTransactions([...transactions, newTransaction]);
      toast.success("Transaction added successfully!");
    } catch (error) {
      console.error("Error adding transaction:", error);
      toast.error(error.response?.data?.message || "Failed to add transaction");
    }
  };

  // ============ SETTINGS ============
  const fetchSettings = async () => {
    try {
      const response = await settingsAPI.get();
      setSettings(response.data.data);
    } catch (error) {
      console.error("Error fetching settings:", error);
    }
  };

  const updateSettings = async (newSettings) => {
    try {
      const response = await settingsAPI.update(newSettings);
      setSettings(response.data.data);
      toast.success("Settings updated successfully!");
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error(error.response?.data?.message || "Failed to update settings");
    }
  };

  // ============ UTILITY FUNCTIONS ============
  const calculateTransactionProfit = (amount, type) => {
    const profitRate = type === "Deposit" 
      ? settings.depositProfitPer1000 
      : settings.withdrawProfitPer1000;
    return (amount / 1000) * profitRate;
  };

  const getLowStockProducts = () => {
    const lowStockGeneral = products.filter((p) => p.stock < settings.lowStockThreshold);
    const lowStockMobiles = mobileModels.filter(
      (m) => m.mobileStock < settings.lowStockThreshold || 
             m.glassStock < settings.lowStockThreshold || 
             m.backCoverStock < settings.lowStockThreshold
    );
    return {
      general: lowStockGeneral,
      mobiles: lowStockMobiles,
    };
  };

  const getTotalProfit = () => {
    const salesProfit = sales.reduce((sum, sale) => sum + (sale.profit || 0), 0);
    const transactionProfit = transactions.reduce((sum, trans) => sum + (trans.profit || 0), 0);
    return salesProfit + transactionProfit;
  };

  const getTotalStockValue = () => {
    const productValue = products.reduce((sum, p) => sum + (p.purchasePrice * p.stock), 0);
    const mobileValue = mobileModels.reduce((sum, m) => {
      return sum + 
        (m.mobilePurchasePrice * m.mobileStock) +
        (m.glassPurchasePrice * m.glassStock) +
        (m.backCoverPurchasePrice * m.backCoverStock);
    }, 0);
    return productValue + mobileValue;
  };

  const getTotalProductProfit = () => {
    return sales.reduce((sum, sale) => sum + (sale.profit || 0), 0);
  };

  const getTotalTransactionProfit = () => {
    return transactions.reduce((sum, trans) => sum + (trans.profit || 0), 0);
  };

  // ============ CATEGORIES ============
  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      console.log("Categories response:", response.data);
      const categoriesWithId = response.data.data.map((category) => ({
        ...category,
        id: category._id,
      }));
      console.log("Categories with ID:", categoriesWithId);
      setCategories(categoriesWithId);
    } catch (error) {
      console.error("Error fetching categories:", error);
      console.error("Error details:", error.response?.data);
      toast.error("Failed to load categories");
    }
  };

  const addCategory = async (category) => {
    try {
      const response = await categoryAPI.create(category);
      const newCategory = {
        ...response.data.data,
        id: response.data.data._id,
      };
      setCategories([...categories, newCategory]);
      toast.success("Category added successfully!");
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error(error.response?.data?.message || "Failed to add category");
    }
  };

  const updateCategory = async (id, updatedCategory) => {
    try {
      const response = await categoryAPI.update(id, updatedCategory);
      const updated = {
        ...response.data.data,
        id: response.data.data._id,
      };
      setCategories(categories.map((c) => (c.id === id ? updated : c)));
      // Refresh products as category name might have changed
      await fetchProducts();
      toast.success("Category updated successfully!");
    } catch (error) {
      console.error("Error updating category:", error);
      toast.error(error.response?.data?.message || "Failed to update category");
    }
  };

  const deleteCategory = async (id) => {
    try {
      await categoryAPI.delete(id);
      setCategories(categories.filter((c) => c.id !== id));
      toast.success("Category deleted successfully!");
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error(error.response?.data?.message || "Failed to delete category");
    }
  };

  const value = {
    // State
    products,
    mobileModels,
    sales,
    transactions,
    settings,
    categories,
    loading,
    
    // Product functions
    addProduct,
    updateProduct,
    deleteProduct,
    fetchProducts,
    
    // Mobile functions
    addMobile,
    updateMobile,
    deleteMobile,
    fetchMobiles,
    
    // Sale functions
    addSale,
    fetchSales,
    
    // Transaction functions
    addTransaction,
    fetchTransactions,
    
    // Settings functions
    updateSettings,
    fetchSettings,
    
    // Category functions
    addCategory,
    updateCategory,
    deleteCategory,
    fetchCategories,
    
    // Utility functions
    calculateTransactionProfit,
    getLowStockProducts,
    getTotalProfit,
    getTotalStockValue,
    getTotalProductProfit,
    getTotalTransactionProfit,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
