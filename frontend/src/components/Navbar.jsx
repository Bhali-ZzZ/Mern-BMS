import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Navbar = ({ toggleMobileMenu }) => {
  const navigate = useNavigate();
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quickSaleQuantity, setQuickSaleQuantity] = useState(1);
  
  const { products, mobileModels, addSale } = useContext(AppContext);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      toast.info("Logged out successfully!");
      navigate("/login");
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Combine all searchable items
  const getAllSearchableItems = () => {
    const items = [];
    
    // Add general products
    products.forEach(product => {
      items.push({
        type: 'general',
        id: `general-${product.id}`,
        name: product.name,
        category: product.category,
        subCategory: product.subCategory,
        stock: product.stock,
        price: product.sellingPrice,
        purchasePrice: product.purchasePrice,
        productData: product
      });
    });
    
    // Add mobile phones
    mobileModels.forEach(mobile => {
      if (mobile.mobileStock > 0 || mobile.mobilePurchasePrice > 0) {
        items.push({
          type: 'mobile-phone',
          id: `mobile-${mobile.id}`,
          name: `${mobile.name} - Mobile Phone`,
          category: 'Mobile Phones',
          subCategory: mobile.type,
          stock: mobile.mobileStock,
          price: mobile.mobileSellingPrice,
          purchasePrice: mobile.mobilePurchasePrice,
          mobileData: mobile
        });
      }
    });
    
    // Add mobile glasses
    mobileModels.forEach(mobile => {
      if (mobile.glassStock > 0 || mobile.glassPurchasePrice > 0) {
        items.push({
          type: 'mobile-glass',
          id: `glass-${mobile.id}`,
          name: `${mobile.name} - Tempered Glass`,
          category: 'Mobile Accessories',
          subCategory: 'Glass',
          stock: mobile.glassStock,
          price: mobile.glassSellingPrice,
          purchasePrice: mobile.glassPurchasePrice,
          mobileData: mobile
        });
      }
    });
    
    // Add mobile covers
    mobileModels.forEach(mobile => {
      items.push({
        type: 'mobile-cover',
        id: `cover-${mobile.id}`,
        name: `${mobile.name} - Back Cover`,
        category: 'Mobile Accessories',
        subCategory: 'Cover',
        stock: mobile.backCoverStock,
        price: mobile.backCoverSellingPrice,
        purchasePrice: mobile.backCoverPurchasePrice,
        mobileData: mobile
      });
    });
    
    return items;
  };

  // Filter items based on search query
  const getFilteredItems = () => {
    if (!searchQuery.trim()) return [];
    
    const allItems = getAllSearchableItems();
    const query = searchQuery.toLowerCase();
    
    return allItems.filter(item => 
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      (item.subCategory && item.subCategory.toLowerCase().includes(query))
    ).slice(0, 8); // Limit to 8 results
  };

  const handleQuickSale = () => {
    if (!selectedItem) return;
    
    if (quickSaleQuantity <= 0) {
      toast.error("Quantity must be greater than 0!");
      return;
    }
    
    if (quickSaleQuantity > selectedItem.stock) {
      toast.error(`Only ${selectedItem.stock} units available!`);
      return;
    }
    
    const profit = (selectedItem.price - selectedItem.purchasePrice) * quickSaleQuantity;
    
    let saleData = {
      productType: selectedItem.type,
      quantity: quickSaleQuantity,
      salePrice: selectedItem.price,
      profit: profit,
    };
    
    if (selectedItem.type === 'general') {
      saleData.productName = selectedItem.productData.name;
      saleData.mobileModel = null;
    } else if (selectedItem.type === 'mobile-phone') {
      saleData.productName = "Mobile Phone";
      saleData.mobileModel = selectedItem.mobileData.name;
    } else if (selectedItem.type === 'mobile-glass') {
      saleData.productName = "Tempered Glass";
      saleData.mobileModel = selectedItem.mobileData.name;
    } else if (selectedItem.type === 'mobile-cover') {
      saleData.productName = "Back Cover";
      saleData.mobileModel = selectedItem.mobileData.name;
    }
    
    addSale(saleData);
    
    toast.success(`✅ Sold ${quickSaleQuantity}x ${selectedItem.name} | Profit: ₨${profit}`);
    
    // Reset
    setSelectedItem(null);
    setQuickSaleQuantity(1);
    setSearchQuery("");
    setShowSearchResults(false);
  };

  const filteredItems = getFilteredItems();

  return (
    <div className="navbar">
      {/* Mobile Menu Button */}
      <button 
        className="mobile-menu-btn" 
        onClick={toggleMobileMenu}
        aria-label="Toggle Menu"
      >
        ☰
      </button>

      <div className="navbar-left">
        <h1>📱 Bilal Mobile Shop - Admin Panel</h1>
      </div>
      
      {/* Quick Search */}
      <div className="navbar-search-container" style={{ position: "relative", flex: 1, maxWidth: "400px", margin: "0 20px" }}>
        <div className="search-box" style={{ width: "100%" }}>
          <span>🔍</span>
          <input
            type="text"
            placeholder="Quick search products... (e.g., Samsung, Cable, Glass)"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
            style={{ width: "100%" }}
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setShowSearchResults(false);
                setSelectedItem(null);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                padding: "0 8px"
              }}
            >
              ✕
            </button>
          )}
        </div>
        
        {/* Search Results Dropdown */}
        {showSearchResults && searchQuery && filteredItems.length > 0 && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              marginTop: "8px",
              backgroundColor: "white",
              border: "1px solid var(--border-color)",
              borderRadius: "8px",
              boxShadow: "var(--shadow-lg)",
              maxHeight: "400px",
              overflowY: "auto",
              zIndex: 1000
            }}
          >
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  setShowSearchResults(false);
                }}
                style={{
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--light-bg)",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "var(--light-bg)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "white"}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong>{item.name}</strong>
                    <div style={{ fontSize: "12px", color: "var(--text-light)", marginTop: "4px" }}>
                      {item.category} {item.subCategory && `• ${item.subCategory}`} | Stock: {item.stock}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "16px", fontWeight: "bold", color: "var(--success-color)" }}>
                      ₨{item.price}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-light)" }}>
                      {item.stock > 0 ? (
                        <span className="badge badge-success" style={{ fontSize: "10px" }}>Available</span>
                      ) : (
                        <span className="badge badge-danger" style={{ fontSize: "10px" }}>Out of Stock</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="navbar-right">
        <span>{formatDate(currentDateTime)}</span>
        <span>|</span>
        <span>{formatTime(currentDateTime)}</span>
        <span>|</span>
        <button
          onClick={handleLogout}
          className="btn btn-danger btn-sm"
          style={{
            padding: "8px 16px",
            fontSize: "13px",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px"
          }}
        >
          🚪 Logout
        </button>
      </div>
      
      {/* Quick Sale Modal */}
      {selectedItem && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "32px",
              maxWidth: "500px",
              width: "90%",
              boxShadow: "var(--shadow-lg)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: "24px", color: "var(--text-dark)" }}>
              💰 Quick Sale
            </h2>
            
            <div style={{ marginBottom: "24px", padding: "16px", backgroundColor: "var(--light-bg)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>{selectedItem.name}</h3>
              <div style={{ fontSize: "14px", color: "var(--text-light)" }}>
                {selectedItem.category} {selectedItem.subCategory && `• ${selectedItem.subCategory}`}
              </div>
              <div style={{ fontSize: "14px", color: "var(--text-light)", marginTop: "4px" }}>
                Available Stock: <strong>{selectedItem.stock}</strong>
              </div>
              <div style={{ fontSize: "16px", fontWeight: "bold", color: "var(--success-color)", marginTop: "8px" }}>
                Price: ₨{selectedItem.price}
              </div>
            </div>
            
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                Quantity to Sell
              </label>
              <input
                type="number"
                value={quickSaleQuantity}
                onChange={(e) => setQuickSaleQuantity(Number(e.target.value))}
                min="1"
                max={selectedItem.stock}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid var(--border-color)",
                  borderRadius: "8px",
                  fontSize: "16px"
                }}
                autoFocus
              />
            </div>
            
            <div style={{ padding: "16px", backgroundColor: "rgba(39, 174, 96, 0.1)", borderRadius: "8px", marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span>Unit Price:</span>
                <strong>₨{selectedItem.price}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span>Quantity:</span>
                <strong>{quickSaleQuantity}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", paddingTop: "8px", borderTop: "1px solid var(--border-color)" }}>
                <span>Total Sale:</span>
                <strong>₨{(selectedItem.price * quickSaleQuantity).toLocaleString()}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", color: "var(--success-color)", paddingTop: "8px", borderTop: "1px solid var(--border-color)" }}>
                <strong>Profit:</strong>
                <strong>₨{((selectedItem.price - selectedItem.purchasePrice) * quickSaleQuantity).toLocaleString()}</strong>
              </div>
            </div>
            
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleQuickSale}
                className="btn btn-success"
                style={{ flex: 1 }}
              >
                ✓ Complete Sale
              </button>
              <button
                onClick={() => {
                  setSelectedItem(null);
                  setQuickSaleQuantity(1);
                }}
                className="btn btn-danger"
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
