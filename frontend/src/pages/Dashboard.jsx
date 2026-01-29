import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const {
    products,
    sales,
    transactions,
    getTotalProfit,
    getTotalStockValue,
    getTotalProductProfit,
    getTotalTransactionProfit,
    getLowStockProducts,
  } = useContext(AppContext);

  const lowStockProducts = getLowStockProducts();
  const totalLowStock = (lowStockProducts.general?.length || 0) + (lowStockProducts.mobiles?.length || 0);

  // Get recent sales (last 5)
  const recentSales = sales.slice(-5).reverse();

  // Get recent transactions (last 5)
  const recentTransactions = transactions.slice(-5).reverse();

  return (
    <div>
      {/* Dashboard Stats */}
      <div className="dashboard-stats">
        <div className="stat-card info">
          <div className="stat-card-header">
            <h3>Total Products</h3>
            <span className="stat-icon">📦</span>
          </div>
          <div className="stat-value">{products.length}</div>
          <div className="stat-label">Active products in inventory</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-card-header">
            <h3>Total Stock Value</h3>
            <span className="stat-icon">💵</span>
          </div>
          <div className="stat-value">₨{getTotalStockValue().toLocaleString()}</div>
          <div className="stat-label">Current inventory worth</div>
        </div>

        <div className="stat-card success">
          <div className="stat-card-header">
            <h3>Total Profit</h3>
            <span className="stat-icon">💰</span>
          </div>
          <div className="stat-value">₨{getTotalProfit().toLocaleString()}</div>
          <div className="stat-label">
            Products: ₨{getTotalProductProfit().toLocaleString()} | Transactions: ₨
            {getTotalTransactionProfit().toLocaleString()}
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-card-header">
            <h3>Low Stock Alert</h3>
            <span className="stat-icon">⚠️</span>
          </div>
          <div className="stat-value">{totalLowStock}</div>
          <div className="stat-label">Products need restocking</div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {totalLowStock > 0 && (
        <div className="alert alert-warning">
          <span style={{ fontSize: "24px" }}>⚠️</span>
          <div>
            <strong>Stock Alert!</strong> {totalLowStock} item(s) are
            running low on stock (quantity &lt; 5).{" "}
            <Link to="/products" style={{ color: "inherit", fontWeight: "bold" }}>
              View Products →
            </Link>
          </div>
        </div>
      )}

      {/* Recent Activity Grid */}
      <div className="grid-2">
        {/* Recent Sales */}
        <div className="section">
          <div className="section-header">
            <h3>📊 Recent Sales</h3>
          </div>
          {recentSales.length > 0 ? (
            <div className="activity-list">
              {recentSales.map((sale) => (
                <div key={sale.id} className="activity-item">
                  <h4>{sale.productName}</h4>
                  <p>
                    Quantity: {sale.quantity} | Sale: ₨{sale.salePrice.toLocaleString()} | 
                    Profit: <span style={{ color: "var(--success-color)", fontWeight: "bold" }}>
                      ₨{sale.profit.toLocaleString()}
                    </span>
                  </p>
                  <p style={{ fontSize: "12px", marginTop: "4px" }}>{sale.date}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No sales recorded yet</p>
            </div>
          )}
          <div style={{ marginTop: "16px", textAlign: "center" }}>
            <Link to="/sales" className="btn btn-primary btn-sm">
              View All Sales →
            </Link>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="section">
          <div className="section-header">
            <h3>💳 Recent Transactions</h3>
          </div>
          {recentTransactions.length > 0 ? (
            <div className="activity-list">
              {recentTransactions.map((trans) => (
                <div key={trans.id} className="activity-item">
                  <h4>
                    {trans.type} - {trans.service}
                  </h4>
                  <p>
                    Amount: ₨{trans.amount.toLocaleString()} | 
                    Profit: <span style={{ color: "var(--success-color)", fontWeight: "bold" }}>
                      ₨{trans.profit.toLocaleString()}
                    </span>
                  </p>
                  <p style={{ fontSize: "12px", marginTop: "4px" }}>{trans.date}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No transactions recorded yet</p>
            </div>
          )}
          <div style={{ marginTop: "16px", textAlign: "center" }}>
            <Link to="/transactions" className="btn btn-primary btn-sm">
              View All Transactions →
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section">
        <div className="section-header">
          <h3>⚡ Quick Actions</h3>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link to="/mobiles" className="btn btn-info" style={{ backgroundColor: "var(--secondary-color)" }}>
            📱 Manage Mobile Models
          </Link>
          <Link to="/add-product" className="btn btn-success">
            ➕ Add New Product
          </Link>
          <Link to="/sales" className="btn btn-primary">
            💰 Record Sale
          </Link>
          <Link to="/transactions" className="btn btn-warning">
            💳 Add Transaction
          </Link>
          <Link to="/reports" className="btn btn-info" style={{ backgroundColor: "var(--info-color)" }}>
            📈 View Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
