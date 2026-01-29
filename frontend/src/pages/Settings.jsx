import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Settings = () => {
  const { settings, updateSettings } = useContext(AppContext);
  const [formData, setFormData] = useState(settings);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      Number(formData.depositProfitPer1000) < 0 ||
      Number(formData.withdrawProfitPer1000) < 0 ||
      Number(formData.lowStockThreshold) < 0
    ) {
      toast.error("Values cannot be negative!");
      return;
    }

    updateSettings({
      depositProfitPer1000: Number(formData.depositProfitPer1000),
      withdrawProfitPer1000: Number(formData.withdrawProfitPer1000),
      lowStockThreshold: Number(formData.lowStockThreshold),
      shopName: formData.shopName,
    });

    toast.success("Settings updated successfully!");
  };

  const handleReset = () => {
    const defaultSettings = {
      depositProfitPer1000: 10,
      withdrawProfitPer1000: 20,
      lowStockThreshold: 5,
      shopName: "Bilal Mobile Shop",
    };
    setFormData(defaultSettings);
    updateSettings(defaultSettings);
    toast.info("Settings reset to default values!");
  };

  return (
    <div>
      <div className="form-container">
        <div className="form-header">
          <h2>⚙️ System Settings</h2>
          <p>Configure system-wide settings and profit rates</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Shop Information */}
          <div className="section" style={{ marginBottom: "24px", padding: "20px", backgroundColor: "var(--light-bg)", borderRadius: "8px" }}>
            <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "var(--primary-color)" }}>
              🏪 Shop Information
            </h3>
            <div className="form-group">
              <label htmlFor="shopName">Shop Name</label>
              <input
                type="text"
                id="shopName"
                name="shopName"
                value={formData.shopName}
                onChange={handleChange}
                placeholder="Enter shop name"
              />
            </div>
          </div>

          {/* Transaction Profit Rates */}
          <div className="section" style={{ marginBottom: "24px", padding: "20px", backgroundColor: "rgba(52, 152, 219, 0.1)", borderRadius: "8px" }}>
            <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "var(--secondary-color)" }}>
              💳 Transaction Profit Rates
            </h3>
            <p style={{ fontSize: "14px", color: "var(--text-light)", marginBottom: "16px" }}>
              Set the profit amount you earn per ₨1000 for JazzCash, Easypaisa, and Bank transactions
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="depositProfitPer1000">
                  💵 Deposit Profit (per ₨1000)
                </label>
                <input
                  type="number"
                  id="depositProfitPer1000"
                  name="depositProfitPer1000"
                  value={formData.depositProfitPer1000}
                  onChange={handleChange}
                  placeholder="Enter profit per 1000"
                  min="0"
                />
                <div style={{ fontSize: "12px", color: "var(--text-light)", marginTop: "4px" }}>
                  Current: ₨{formData.depositProfitPer1000} per ₨1000 deposited
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="withdrawProfitPer1000">
                  💸 Withdraw Profit (per ₨1000)
                </label>
                <input
                  type="number"
                  id="withdrawProfitPer1000"
                  name="withdrawProfitPer1000"
                  value={formData.withdrawProfitPer1000}
                  onChange={handleChange}
                  placeholder="Enter profit per 1000"
                  min="0"
                />
                <div style={{ fontSize: "12px", color: "var(--text-light)", marginTop: "4px" }}>
                  Current: ₨{formData.withdrawProfitPer1000} per ₨1000 withdrawn
                </div>
              </div>
            </div>

            {/* Example Calculations */}
            <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "white", borderRadius: "8px" }}>
              <h4 style={{ fontSize: "14px", marginBottom: "8px", color: "var(--text-dark)" }}>
                📊 Example Profit Calculations:
              </h4>
              <div style={{ fontSize: "13px", lineHeight: "1.8", color: "var(--text-dark)" }}>
                <div>• Deposit ₨1000 → Profit: ₨{formData.depositProfitPer1000}</div>
                <div>• Deposit ₨5000 → Profit: ₨{formData.depositProfitPer1000 * 5}</div>
                <div>• Withdraw ₨1000 → Profit: ₨{formData.withdrawProfitPer1000}</div>
                <div>• Withdraw ₨5000 → Profit: ₨{formData.withdrawProfitPer1000 * 5}</div>
              </div>
            </div>
          </div>

          {/* Inventory Settings */}
          <div className="section" style={{ marginBottom: "24px", padding: "20px", backgroundColor: "rgba(243, 156, 18, 0.1)", borderRadius: "8px" }}>
            <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "var(--warning-color)" }}>
              📦 Inventory Settings
            </h3>

            <div className="form-group">
              <label htmlFor="lowStockThreshold">
                ⚠️ Low Stock Alert Threshold
              </label>
              <input
                type="number"
                id="lowStockThreshold"
                name="lowStockThreshold"
                value={formData.lowStockThreshold}
                onChange={handleChange}
                placeholder="Enter threshold"
                min="1"
              />
              <div style={{ fontSize: "12px", color: "var(--text-light)", marginTop: "4px" }}>
                Alert when stock quantity goes below {formData.lowStockThreshold} units
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              ✓ Save Settings
            </button>
            <button
              type="button"
              className="btn btn-warning"
              onClick={handleReset}
            >
              🔄 Reset to Default
            </button>
          </div>
        </form>
      </div>

      {/* Information Section */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>ℹ️ Settings Information</h3>
        </div>
        <div style={{ lineHeight: "1.8" }}>
          <div className="alert alert-info">
            <span style={{ fontSize: "24px" }}>💡</span>
            <div>
              <strong>Important Notes:</strong>
              <ul style={{ marginTop: "8px", paddingLeft: "20px" }}>
                <li>Transaction profit rates apply to all JazzCash, Easypaisa, and Bank transactions</li>
                <li>Changes take effect immediately for new transactions</li>
                <li>Existing transaction profits will not be recalculated</li>
                <li>Low stock threshold determines when products show warnings</li>
                <li>You can always reset to default values if needed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Current Settings Summary */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>📋 Current Active Settings</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Deposit Profit Rate</h3>
            </div>
            <div className="stat-value">₨{settings.depositProfitPer1000}</div>
            <div className="stat-label">per ₨1000 deposited</div>
          </div>

          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Withdraw Profit Rate</h3>
            </div>
            <div className="stat-value">₨{settings.withdrawProfitPer1000}</div>
            <div className="stat-label">per ₨1000 withdrawn</div>
          </div>

          <div className="stat-card danger">
            <div className="stat-card-header">
              <h3>Low Stock Threshold</h3>
            </div>
            <div className="stat-value">{settings.lowStockThreshold}</div>
            <div className="stat-label">units alert level</div>
          </div>

          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Shop Name</h3>
            </div>
            <div className="stat-value" style={{ fontSize: "20px" }}>📱</div>
            <div className="stat-label">{settings.shopName}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
