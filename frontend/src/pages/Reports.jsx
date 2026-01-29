import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Reports = () => {
  const {
    products,
    mobileModels,
    sales,
    transactions,
    getTotalProfit,
    getTotalProductProfit,
    getTotalTransactionProfit,
    getLowStockProducts,
  } = useContext(AppContext);

  const lowStockProducts = getLowStockProducts();
  const totalLowStock = (lowStockProducts.general?.length || 0) + (lowStockProducts.mobiles?.length || 0);

  // Calculate monthly profit (assuming all data is from current month for demo)
  const monthlyProductProfit = getTotalProductProfit();
  const monthlyTransactionProfit = getTotalTransactionProfit();
  const totalMonthlyProfit = getTotalProfit();

  // Top selling products (combining general and mobile accessories)
  const getTopSellingProducts = () => {
    const productSales = {};
    sales.forEach((sale) => {
      const key = sale.productType === "general" 
        ? sale.productName 
        : `${sale.productName} - ${sale.mobileModel}`;
      
      if (productSales[key]) {
        productSales[key] += sale.quantity;
      } else {
        productSales[key] = sale.quantity;
      }
    });

    return Object.entries(productSales)
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  };

  const topProducts = getTopSellingProducts();

  // Service-wise transaction analysis
  const getServiceWiseAnalysis = () => {
    const serviceData = {};
    transactions.forEach((trans) => {
      if (!serviceData[trans.service]) {
        serviceData[trans.service] = { amount: 0, profit: 0, count: 0 };
      }
      serviceData[trans.service].amount += trans.amount;
      serviceData[trans.service].profit += trans.profit;
      serviceData[trans.service].count += 1;
    });
    return serviceData;
  };

  const serviceAnalysis = getServiceWiseAnalysis();

  return (
    <div>
      {/* Overall Profit Report */}
      <div className="section">
        <div className="section-header">
          <h3>📊 Monthly Profit Report</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Product Sales Profit</h3>
              <span className="stat-icon">📦</span>
            </div>
            <div className="stat-value">
              ₨{monthlyProductProfit.toLocaleString()}
            </div>
            <div className="stat-label">From {sales.length} sales transactions</div>
          </div>

          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Transaction Profit</h3>
              <span className="stat-icon">💳</span>
            </div>
            <div className="stat-value">
              ₨{monthlyTransactionProfit.toLocaleString()}
            </div>
            <div className="stat-label">
              From {transactions.length} deposit/withdraw transactions
            </div>
          </div>

          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Total Monthly Profit</h3>
              <span className="stat-icon">💰</span>
            </div>
            <div className="stat-value">
              ₨{totalMonthlyProfit.toLocaleString()}
            </div>
            <div className="stat-label">Combined profit from all sources</div>
          </div>
        </div>
      </div>

      {/* Stock Alerts */}
      <div className="section">
        <div className="section-header">
          <h3>⚠️ Stock Alerts</h3>
        </div>
        {totalLowStock > 0 ? (
          <div>
            <div className="alert alert-warning" style={{ marginBottom: "16px" }}>
              <span style={{ fontSize: "24px" }}>⚠️</span>
              <div>
                <strong>Low Stock Warning!</strong>
                <br />
                {totalLowStock} item(s) have stock quantity less than 5.
                Restock them soon to avoid running out.
              </div>
            </div>

            {/* General Products Low Stock */}
            {lowStockProducts.general && lowStockProducts.general.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h4 style={{ fontSize: "16px", marginBottom: "12px", color: "var(--text-dark)" }}>
                  📦 General Products
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Sub-Category</th>
                      <th>Current Stock</th>
                      <th>Purchase Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockProducts.general.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <strong>{product.name}</strong>
                        </td>
                        <td>{product.category}</td>
                        <td>
                          <span className="badge badge-info" style={{ fontSize: "11px" }}>
                            {product.subCategory}
                          </span>
                        </td>
                        <td>
                          <strong style={{ color: "var(--danger-color)" }}>
                            {product.stock}
                          </strong>
                        </td>
                        <td>₨{product.purchasePrice.toLocaleString()}</td>
                        <td>
                          <span className="badge badge-danger">⚠️ Low Stock</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Mobile Accessories Low Stock */}
            {lowStockProducts.mobiles && lowStockProducts.mobiles.length > 0 && (
              <div>
                <h4 style={{ fontSize: "16px", marginBottom: "12px", color: "var(--text-dark)" }}>
                  📱 Mobile Accessories
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>Mobile Model</th>
                      <th>Type</th>
                      <th>Glass Stock</th>
                      <th>Cover Stock</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockProducts.mobiles.map((mobile) => (
                      <tr key={mobile.id}>
                        <td>
                          <strong>{mobile.name}</strong>
                        </td>
                        <td>
                          <span className={`badge ${mobile.type === "Touch Mobile" ? "badge-info" : "badge-warning"}`}>
                            {mobile.type}
                          </span>
                        </td>
                        <td>
                          <strong style={{ color: mobile.glassStock < 5 ? "var(--danger-color)" : "inherit" }}>
                            {mobile.glassStock}
                          </strong>
                        </td>
                        <td>
                          <strong style={{ color: mobile.backCoverStock < 5 ? "var(--danger-color)" : "inherit" }}>
                            {mobile.backCoverStock}
                          </strong>
                        </td>
                        <td>
                          {mobile.glassStock < 5 && (
                            <span className="badge badge-danger" style={{ marginRight: "4px" }}>
                              Glass Low
                            </span>
                          )}
                          {mobile.backCoverStock < 5 && (
                            <span className="badge badge-danger">Cover Low</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="alert alert-success">
            <span style={{ fontSize: "24px" }}>✓</span>
            <div>
              <strong>All Good!</strong>
              <br />
              All products have sufficient stock levels.
            </div>
          </div>
        )}
      </div>

      {/* Top Selling Products */}
      <div className="section">
        <div className="section-header">
          <h3>🏆 Top Selling Products</h3>
        </div>
        {topProducts.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Product Name</th>
                <th>Total Quantity Sold</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={product.name}>
                  <td>
                    <strong>#{index + 1}</strong>
                  </td>
                  <td>
                    <strong>{product.name}</strong>
                  </td>
                  <td>
                    <strong style={{ color: "var(--success-color)" }}>
                      {product.quantity} units
                    </strong>
                  </td>
                  <td>
                    {index === 0 && (
                      <span className="badge badge-success">🏆 Best Seller</span>
                    )}
                    {index === 1 && (
                      <span className="badge badge-info">🥈 2nd Best</span>
                    )}
                    {index === 2 && (
                      <span className="badge badge-warning">🥉 3rd Best</span>
                    )}
                    {index > 2 && <span className="badge badge-info">Top 5</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "64px" }}>📊</span>
            <h3>No Sales Data</h3>
            <p>Start recording sales to see top selling products</p>
          </div>
        )}
      </div>

      {/* Service-wise Transaction Analysis */}
      <div className="section">
        <div className="section-header">
          <h3>💳 Service-wise Transaction Analysis</h3>
        </div>
        {Object.keys(serviceAnalysis).length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Total Transactions</th>
                <th>Total Amount</th>
                <th>Total Profit</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(serviceAnalysis).map(([service, data]) => (
                <tr key={service}>
                  <td>
                    <strong>{service}</strong>
                  </td>
                  <td>{data.count}</td>
                  <td>₨{data.amount.toLocaleString()}</td>
                  <td style={{ color: "var(--success-color)", fontWeight: "bold" }}>
                    ₨{data.profit.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "64px" }}>💳</span>
            <h3>No Transaction Data</h3>
            <p>Start recording transactions to see service-wise analysis</p>
          </div>
        )}
      </div>

      {/* Transaction Type Analysis */}
      <div className="section">
        <div className="section-header">
          <h3>📈 Deposit vs Withdraw Analysis</h3>
        </div>
        <div className="grid-2">
          <div
            style={{
              padding: "24px",
              backgroundColor: "rgba(39, 174, 96, 0.1)",
              borderRadius: "12px",
              borderLeft: "4px solid var(--success-color)",
            }}
          >
            <h4 style={{ marginBottom: "16px", color: "var(--success-color)" }}>
              💵 Deposits
            </h4>
            <div style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "8px" }}>
              {transactions.filter((t) => t.type === "Deposit").length}
            </div>
            <div style={{ fontSize: "14px", marginBottom: "12px" }}>
              Total: ₨
              {transactions
                .filter((t) => t.type === "Deposit")
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </div>
            <div
              style={{
                fontSize: "14px",
                color: "var(--success-color)",
                fontWeight: "bold",
              }}
            >
              Profit: ₨
              {transactions
                .filter((t) => t.type === "Deposit")
                .reduce((sum, t) => sum + t.profit, 0)
                .toLocaleString()}
            </div>
          </div>

          <div
            style={{
              padding: "24px",
              backgroundColor: "rgba(243, 156, 18, 0.1)",
              borderRadius: "12px",
              borderLeft: "4px solid var(--warning-color)",
            }}
          >
            <h4 style={{ marginBottom: "16px", color: "var(--warning-color)" }}>
              💸 Withdrawals
            </h4>
            <div style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "8px" }}>
              {transactions.filter((t) => t.type === "Withdraw").length}
            </div>
            <div style={{ fontSize: "14px", marginBottom: "12px" }}>
              Total: ₨
              {transactions
                .filter((t) => t.type === "Withdraw")
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </div>
            <div
              style={{
                fontSize: "14px",
                color: "var(--success-color)",
                fontWeight: "bold",
              }}
            >
              Profit: ₨
              {transactions
                .filter((t) => t.type === "Withdraw")
                .reduce((sum, t) => sum + t.profit, 0)
                .toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="section">
        <div className="section-header">
          <h3>📋 Complete Summary</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Total Products</h3>
            </div>
            <div className="stat-value">{products.length + mobileModels.length}</div>
            <div className="stat-label">General + Mobile Models</div>
          </div>
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Total Sales</h3>
            </div>
            <div className="stat-value">{sales.length}</div>
            <div className="stat-label">Transactions completed</div>
          </div>
          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Money Transactions</h3>
            </div>
            <div className="stat-value">{transactions.length}</div>
            <div className="stat-label">Deposits + Withdrawals</div>
          </div>
          <div className="stat-card danger">
            <div className="stat-card-header">
              <h3>Items Sold</h3>
            </div>
            <div className="stat-value">
              {sales.reduce((sum, s) => sum + s.quantity, 0)}
            </div>
            <div className="stat-label">Total units sold</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
