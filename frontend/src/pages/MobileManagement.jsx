import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const MobileManagement = () => {
  const { mobileModels, addMobile, updateMobile, deleteMobile } =
    useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMobile, setEditingMobile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "Touch Mobile",
    mobileStock: "",
    mobilePurchasePrice: "",
    mobileSellingPrice: "",
    glassStock: "",
    glassPurchasePrice: "",
    glassSellingPrice: "",
    backCoverStock: "",
    backCoverPurchasePrice: "",
    backCoverSellingPrice: "",
  });

  // Filter mobiles based on search query
  const filteredMobiles = mobileModels.filter((mobile) =>
    mobile.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      type: "Touch Mobile",
      mobileStock: "",
      mobilePurchasePrice: "",
      mobileSellingPrice: "",
      glassStock: "",
      glassPurchasePrice: "",
      glassSellingPrice: "",
      backCoverStock: "",
      backCoverPurchasePrice: "",
      backCoverSellingPrice: "",
    });
    setShowAddForm(false);
    setEditingMobile(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name) {
      toast.error("Please enter mobile name!");
      return;
    }

    const mobileData = {
      name: formData.name,
      type: formData.type,
      mobileStock: Number(formData.mobileStock) || 0,
      mobilePurchasePrice: Number(formData.mobilePurchasePrice) || 0,
      mobileSellingPrice: Number(formData.mobileSellingPrice) || 0,
      glassStock: Number(formData.glassStock) || 0,
      glassPurchasePrice: Number(formData.glassPurchasePrice) || 0,
      glassSellingPrice: Number(formData.glassSellingPrice) || 0,
      backCoverStock: Number(formData.backCoverStock) || 0,
      backCoverPurchasePrice: Number(formData.backCoverPurchasePrice) || 0,
      backCoverSellingPrice: Number(formData.backCoverSellingPrice) || 0,
    };

    if (editingMobile) {
      updateMobile(editingMobile, mobileData);
      toast.success(`${formData.name} updated successfully!`);
    } else {
      addMobile(mobileData);
      toast.success(`${formData.name} added successfully!`);
    }

    resetForm();
  };

  const handleEdit = (mobile) => {
    setEditingMobile(mobile.id);
    setFormData(mobile);
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteMobile(id);
      toast.success(`${name} deleted successfully!`);
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return <span className="badge badge-danger">Out of Stock</span>;
    if (stock < 5) return <span className="badge badge-warning">Low Stock</span>;
    return <span className="badge badge-success">In Stock</span>;
  };

  return (
    <div>
      {/* Add/Edit Mobile Form */}
      {showAddForm && (
        <div className="form-container" style={{ marginBottom: "24px" }}>
          <div className="form-header">
            <h2>
              {editingMobile ? "✏️ Edit Mobile Model" : "📱 Add New Mobile Model"}
            </h2>
            <p>
              Add mobile model with glass and back cover stock details
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">
                  Mobile Model Name <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Samsung A54"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="type">
                  Mobile Type <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="Touch Mobile">Touch Mobile</option>
                  <option value="Keypad Mobile">Keypad Mobile</option>
                </select>
              </div>
            </div>

            {/* Mobile Phone Stock Section */}
            <div style={{ marginTop: "24px", padding: "16px", backgroundColor: "rgba(155, 89, 182, 0.1)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#9b59b6" }}>
                📱 Mobile Phone Stock Details
              </h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="mobileStock">Mobile Stock Quantity</label>
                  <input
                    type="number"
                    id="mobileStock"
                    name="mobileStock"
                    value={formData.mobileStock}
                    onChange={handleChange}
                    placeholder="Enter mobile stock"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mobilePurchasePrice">
                    Mobile Purchase Price (₨)
                  </label>
                  <input
                    type="number"
                    id="mobilePurchasePrice"
                    name="mobilePurchasePrice"
                    value={formData.mobilePurchasePrice}
                    onChange={handleChange}
                    placeholder="Purchase price"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mobileSellingPrice">
                    Mobile Selling Price (₨)
                  </label>
                  <input
                    type="number"
                    id="mobileSellingPrice"
                    name="mobileSellingPrice"
                    value={formData.mobileSellingPrice}
                    onChange={handleChange}
                    placeholder="Selling price"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* Tempered Glass Section */}
            <div style={{ marginTop: "24px", padding: "16px", backgroundColor: "rgba(52, 152, 219, 0.1)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "var(--secondary-color)" }}>
                🛡️ Tempered Glass Details
              </h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="glassStock">Glass Stock Quantity</label>
                  <input
                    type="number"
                    id="glassStock"
                    name="glassStock"
                    value={formData.glassStock}
                    onChange={handleChange}
                    placeholder="Enter stock"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="glassPurchasePrice">
                    Glass Purchase Price (₨)
                  </label>
                  <input
                    type="number"
                    id="glassPurchasePrice"
                    name="glassPurchasePrice"
                    value={formData.glassPurchasePrice}
                    onChange={handleChange}
                    placeholder="Purchase price"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="glassSellingPrice">
                    Glass Selling Price (₨)
                  </label>
                  <input
                    type="number"
                    id="glassSellingPrice"
                    name="glassSellingPrice"
                    value={formData.glassSellingPrice}
                    onChange={handleChange}
                    placeholder="Selling price"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* Back Cover Section */}
            <div style={{ marginTop: "16px", padding: "16px", backgroundColor: "rgba(39, 174, 96, 0.1)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "var(--success-color)" }}>
                📱 Back Cover Details
              </h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="backCoverStock">Cover Stock Quantity</label>
                  <input
                    type="number"
                    id="backCoverStock"
                    name="backCoverStock"
                    value={formData.backCoverStock}
                    onChange={handleChange}
                    placeholder="Enter stock"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="backCoverPurchasePrice">
                    Cover Purchase Price (₨)
                  </label>
                  <input
                    type="number"
                    id="backCoverPurchasePrice"
                    name="backCoverPurchasePrice"
                    value={formData.backCoverPurchasePrice}
                    onChange={handleChange}
                    placeholder="Purchase price"
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="backCoverSellingPrice">
                    Cover Selling Price (₨)
                  </label>
                  <input
                    type="number"
                    id="backCoverSellingPrice"
                    name="backCoverSellingPrice"
                    value={formData.backCoverSellingPrice}
                    onChange={handleChange}
                    placeholder="Selling price"
                    min="0"
                  />
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-success">
                {editingMobile ? "✓ Update Mobile" : "✓ Add Mobile"}
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={resetForm}
              >
                ✕ Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mobile Models List */}
      <div className="table-container">
        <div className="table-header">
          <h2>📱 Mobile Models & Accessories</h2>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div className="search-box">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search mobile..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="btn btn-success btn-sm"
              >
                ➕ Add Mobile
              </button>
            )}
          </div>
        </div>

        {filteredMobiles.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Mobile Model</th>
                  <th>Type</th>
                  <th colSpan="3" style={{ textAlign: "center", background: "rgba(155, 89, 182, 0.1)" }}>
                    📱 Mobile Phone
                  </th>
                  <th colSpan="3" style={{ textAlign: "center", background: "rgba(52, 152, 219, 0.1)" }}>
                    🛡️ Tempered Glass
                  </th>
                  <th colSpan="3" style={{ textAlign: "center", background: "rgba(39, 174, 96, 0.1)" }}>
                    📱 Back Cover
                  </th>
                  <th>Date Added</th>
                  <th>Actions</th>
                </tr>
                <tr>
                  <th></th>
                  <th></th>
                  <th></th>
                  <th style={{ background: "rgba(155, 89, 182, 0.05)" }}>Stock</th>
                  <th style={{ background: "rgba(155, 89, 182, 0.05)" }}>Purchase</th>
                  <th style={{ background: "rgba(155, 89, 182, 0.05)" }}>Selling</th>
                  <th style={{ background: "rgba(52, 152, 219, 0.05)" }}>Stock</th>
                  <th style={{ background: "rgba(52, 152, 219, 0.05)" }}>Purchase</th>
                  <th style={{ background: "rgba(52, 152, 219, 0.05)" }}>Selling</th>
                  <th style={{ background: "rgba(39, 174, 96, 0.05)" }}>Stock</th>
                  <th style={{ background: "rgba(39, 174, 96, 0.05)" }}>Purchase</th>
                  <th style={{ background: "rgba(39, 174, 96, 0.05)" }}>Selling</th>
                  <th></th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredMobiles.map((mobile) => (
                  <tr key={mobile.id}>
                    <td>{mobile.id}</td>
                    <td>
                      <strong>{mobile.name}</strong>
                    </td>
                    <td>
                      <span className={`badge ${mobile.type === "Touch Mobile" ? "badge-info" : "badge-warning"}`}>
                        {mobile.type}
                      </span>
                    </td>
                    {/* Mobile Phone Details */}
                    <td style={{ background: "rgba(155, 89, 182, 0.02)" }}>
                      <strong>{mobile.mobileStock}</strong>
                      <br />
                      {getStockStatus(mobile.mobileStock)}
                    </td>
                    <td style={{ background: "rgba(155, 89, 182, 0.02)" }}>
                      ₨{mobile.mobilePurchasePrice?.toLocaleString()}
                    </td>
                    <td style={{ background: "rgba(155, 89, 182, 0.02)" }}>
                      ₨{mobile.mobileSellingPrice?.toLocaleString()}
                    </td>
                    {/* Glass Details */}
                    <td style={{ background: "rgba(52, 152, 219, 0.02)" }}>
                      <strong>{mobile.glassStock}</strong>
                      <br />
                      {getStockStatus(mobile.glassStock)}
                    </td>
                    <td style={{ background: "rgba(52, 152, 219, 0.02)" }}>
                      ₨{mobile.glassPurchasePrice}
                    </td>
                    <td style={{ background: "rgba(52, 152, 219, 0.02)" }}>
                      ₨{mobile.glassSellingPrice}
                    </td>
                    {/* Cover Details */}
                    <td style={{ background: "rgba(39, 174, 96, 0.02)" }}>
                      <strong>{mobile.backCoverStock}</strong>
                      <br />
                      {getStockStatus(mobile.backCoverStock)}
                    </td>
                    <td style={{ background: "rgba(39, 174, 96, 0.02)" }}>
                      ₨{mobile.backCoverPurchasePrice}
                    </td>
                    <td style={{ background: "rgba(39, 174, 96, 0.02)" }}>
                      ₨{mobile.backCoverSellingPrice}
                    </td>
                    <td>{mobile.dateAdded}</td>
                    <td>
                      <button
                        onClick={() => handleEdit(mobile)}
                        className="btn btn-warning btn-sm"
                        style={{ marginRight: "4px" }}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(mobile.id, mobile.name)}
                        className="btn btn-danger btn-sm"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "64px" }}>📱</span>
            <h3>No Mobile Models Found</h3>
            <p>
              {searchQuery
                ? "Try a different search term"
                : "Add mobile models to track glass and back cover stock"}
            </p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>📊 Mobile Accessories Summary</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Total Mobile Models</h3>
            </div>
            <div className="stat-value">{mobileModels.length}</div>
          </div>
          <div className="stat-card" style={{ background: "linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)" }}>
            <div className="stat-card-header">
              <h3>Total Mobile Stock</h3>
            </div>
            <div className="stat-value">
              {mobileModels.reduce((sum, m) => sum + m.mobileStock, 0)}
            </div>
          </div>
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Total Glass Stock</h3>
            </div>
            <div className="stat-value">
              {mobileModels.reduce((sum, m) => sum + m.glassStock, 0)}
            </div>
          </div>
          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Total Cover Stock</h3>
            </div>
            <div className="stat-value">
              {mobileModels.reduce((sum, m) => sum + m.backCoverStock, 0)}
            </div>
          </div>
          <div className="stat-card danger">
            <div className="stat-card-header">
              <h3>Low Stock Items</h3>
            </div>
            <div className="stat-value">
              {mobileModels.filter((m) => m.mobileStock < 5 || m.glassStock < 5 || m.backCoverStock < 5).length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileManagement;
