import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Sales = () => {
  const { products, mobileModels, sales, addSale } = useContext(AppContext);
  const [productType, setProductType] = useState("general"); // general, mobile-phone, mobile-glass, mobile-cover
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedMobile, setSelectedMobile] = useState("");
  const [quantity, setQuantity] = useState("");

  const getProductDetails = () => {
    if (productType === "general") {
      return products.find((p) => p.name === selectedProduct);
    } else if (productType === "mobile-phone" || productType === "mobile-glass" || productType === "mobile-cover") {
      return mobileModels.find((m) => m.name === selectedMobile);
    }
    return null;
  };

  const getMaxStock = () => {
    const item = getProductDetails();
    if (!item) return 0;
    
    if (productType === "general") {
      return item.stock;
    } else if (productType === "mobile-phone") {
      return item.mobileStock;
    } else if (productType === "mobile-glass") {
      return item.glassStock;
    } else if (productType === "mobile-cover") {
      return item.backCoverStock;
    }
    return 0;
  };

  const getUnitPrice = () => {
    const item = getProductDetails();
    if (!item) return 0;
    
    if (productType === "general") {
      return item.sellingPrice;
    } else if (productType === "mobile-phone") {
      return item.mobileSellingPrice;
    } else if (productType === "mobile-glass") {
      return item.glassSellingPrice;
    } else if (productType === "mobile-cover") {
      return item.backCoverSellingPrice;
    }
    return 0;
  };

  const getPurchasePrice = () => {
    const item = getProductDetails();
    if (!item) return 0;
    
    if (productType === "general") {
      return item.purchasePrice;
    } else if (productType === "mobile-phone") {
      return item.mobilePurchasePrice;
    } else if (productType === "mobile-glass") {
      return item.glassPurchasePrice;
    } else if (productType === "mobile-cover") {
      return item.backCoverPurchasePrice;
    }
    return 0;
  };

  const calculateSaleTotal = () => {
    if (quantity) {
      return getUnitPrice() * Number(quantity);
    }
    return 0;
  };

  const calculateProfit = () => {
    if (quantity) {
      const profitPerUnit = getUnitPrice() - getPurchasePrice();
      return profitPerUnit * Number(quantity);
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (productType === "general" && !selectedProduct) {
      toast.error("Please select a product!");
      return;
    }

    if ((productType === "mobile-phone" || productType === "mobile-glass" || productType === "mobile-cover") && !selectedMobile) {
      toast.error("Please select a mobile model!");
      return;
    }

    if (!quantity) {
      toast.error("Please enter quantity!");
      return;
    }

    if (Number(quantity) <= 0) {
      toast.error("Quantity must be greater than 0!");
      return;
    }

    const maxStock = getMaxStock();
    if (Number(quantity) > maxStock) {
      toast.error(`Insufficient stock! Only ${maxStock} units available.`);
      return;
    }

    // Prepare sale data
    let saleData = {
      productType: productType,
      quantity: Number(quantity),
      salePrice: getUnitPrice(),
      profit: calculateProfit(),
    };

    if (productType === "general") {
      saleData.productName = selectedProduct;
      saleData.mobileModel = null;
    } else if (productType === "mobile-phone") {
      saleData.productName = "Mobile Phone";
      saleData.mobileModel = selectedMobile;
    } else if (productType === "mobile-glass") {
      saleData.productName = "Tempered Glass";
      saleData.mobileModel = selectedMobile;
    } else if (productType === "mobile-cover") {
      saleData.productName = "Back Cover";
      saleData.mobileModel = selectedMobile;
    }

    // Add sale
    addSale(saleData);

    toast.success(`Sale recorded successfully! Profit: ₨${calculateProfit()}`);

    // Reset form
    setSelectedProduct("");
    setSelectedMobile("");
    setQuantity("");
  };

  const getDisplayName = (sale) => {
    if (sale.productType === "general") {
      return sale.productName;
    } else {
      return `${sale.productName} - ${sale.mobileModel}`;
    }
  };

  return (
    <div>
      {/* Sales Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>💰 Record New Sale</h2>
          <p>Select product type and enter quantity to record a sale</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="productType">
              Product Type <span style={{ color: "red" }}>*</span>
            </label>
            <select
              id="productType"
              value={productType}
              onChange={(e) => {
                setProductType(e.target.value);
                setSelectedProduct("");
                setSelectedMobile("");
                setQuantity("");
              }}
              required
            >
              <option value="general">📦 General Products (Cables, Chargers, etc.)</option>
              <option value="mobile-phone">📱 Mobile Phones</option>
              <option value="mobile-glass">🛡️ Mobile Tempered Glass</option>
              <option value="mobile-cover">📱 Mobile Back Cover</option>
            </select>
          </div>

          <div className="form-grid">
            {productType === "general" ? (
              <div className="form-group">
                <label htmlFor="product">
                  Select Product <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  id="product"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  required
                >
                  <option value="">Choose a product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.name}>
                      {product.name} - {product.category} (Stock: {product.stock})
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="form-group">
                <label htmlFor="mobile">
                  Select Mobile Model <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  id="mobile"
                  value={selectedMobile}
                  onChange={(e) => setSelectedMobile(e.target.value)}
                  required
                >
                  <option value="">Choose a mobile model</option>
                  {mobileModels.map((mobile) => {
                    let stock;
                    if (productType === "mobile-phone") {
                      stock = mobile.mobileStock;
                    } else if (productType === "mobile-glass") {
                      stock = mobile.glassStock;
                    } else {
                      stock = mobile.backCoverStock;
                    }
                    return (
                      <option key={mobile.id} value={mobile.name}>
                        {mobile.name} (Stock: {stock})
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="quantity">
                Quantity <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter quantity"
                min="1"
                max={getMaxStock() || 999}
                required
              />
            </div>
          </div>

          {/* Sale Preview */}
          {((productType === "general" && selectedProduct) || 
            ((productType === "mobile-phone" || productType === "mobile-glass" || productType === "mobile-cover") && selectedMobile)) && 
            quantity && (
            <div style={{ marginTop: "20px" }}>
              <div className="alert alert-info">
                <span style={{ fontSize: "24px" }}>📊</span>
                <div>
                  <strong>Sale Summary</strong>
                  <br />
                  <span style={{ fontSize: "14px" }}>
                    Unit Price: ₨{getUnitPrice().toLocaleString()} | 
                    Total: ₨{calculateSaleTotal().toLocaleString()} | 
                    Profit: ₨{calculateProfit().toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="profit-display">
                <h3>💰 Total Profit from this Sale</h3>
                <div className="amount">₨{calculateProfit().toLocaleString()}</div>
                <p style={{ marginTop: "8px", fontSize: "14px" }}>
                  Stock will be updated automatically after sale
                </p>
              </div>
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              ✓ Record Sale
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                setSelectedProduct("");
                setSelectedMobile("");
                setQuantity("");
              }}
            >
              ✕ Clear
            </button>
          </div>
        </form>
      </div>

      {/* Sales History */}
      <div className="table-container" style={{ marginTop: "24px" }}>
        <div className="table-header">
          <h2>📋 Sales History</h2>
          <div
            style={{
              fontSize: "14px",
              color: "var(--text-light)",
            }}
          >
            Total Sales: {sales.length}
          </div>
        </div>

        {sales.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total Sale</th>
                <th>Profit</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {sales
                .slice()
                .reverse()
                .map((sale) => (
                  <tr key={sale.id}>
                    <td>{sale.id}</td>
                    <td>
                      <strong>{getDisplayName(sale)}</strong>
                      {sale.productType !== "general" && (
                        <br />
                      )}
                      <span className={`badge ${
                        sale.productType === "general" ? "badge-info" : 
                        sale.productType === "mobile-glass" ? "badge-success" : "badge-warning"
                      }`} style={{ fontSize: "10px", marginTop: "4px" }}>
                        {sale.productType === "general" ? "General" : 
                         sale.productType === "mobile-glass" ? "Glass" : "Cover"}
                      </span>
                    </td>
                    <td>{sale.quantity}</td>
                    <td>₨{sale.salePrice.toLocaleString()}</td>
                    <td>₨{(sale.salePrice * sale.quantity).toLocaleString()}</td>
                    <td
                      style={{
                        color: "var(--success-color)",
                        fontWeight: "bold",
                      }}
                    >
                      ₨{sale.profit.toLocaleString()}
                    </td>
                    <td>{sale.date}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "64px" }}>💰</span>
            <h3>No Sales Recorded</h3>
            <p>Start recording sales to see history here</p>
          </div>
        )}
      </div>

      {/* Sales Summary */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>📊 Sales Summary</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Total Sales</h3>
            </div>
            <div className="stat-value">{sales.length}</div>
          </div>
          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Total Revenue</h3>
            </div>
            <div className="stat-value">
              ₨
              {sales
                .reduce((sum, s) => sum + s.salePrice * s.quantity, 0)
                .toLocaleString()}
            </div>
          </div>
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Total Profit</h3>
            </div>
            <div className="stat-value">
              ₨{sales.reduce((sum, s) => sum + s.profit, 0).toLocaleString()}
            </div>
          </div>
          <div className="stat-card danger">
            <div className="stat-card-header">
              <h3>Items Sold</h3>
            </div>
            <div className="stat-value">
              {sales.reduce((sum, s) => sum + s.quantity, 0)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
