import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const ProductList = () => {
  const { products, deleteProduct, updateProduct } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Filter products based on search query
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.subCategory && product.subCategory.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteProduct(id);
      toast.success(`${name} deleted successfully!`);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product.id);
    setEditForm(product);
  };

  const handleSaveEdit = () => {
    updateProduct(editingProduct, editForm);
    setEditingProduct(null);
    toast.success("Product updated successfully!");
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setEditForm({});
  };

  const getStockBadge = (stock) => {
    if (stock < 5) return <span className="badge badge-danger">Low Stock</span>;
    if (stock < 20) return <span className="badge badge-warning">Medium</span>;
    return <span className="badge badge-success">In Stock</span>;
  };

  return (
    <div>
      <div className="table-container">
        <div className="table-header">
          <h2>📦 Products Inventory</h2>
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Sub-Category</th>
                  <th>Purchase Price</th>
                  <th>Selling Price</th>
                  <th>Stock</th>
                  <th>Profit/Unit</th>
                  <th>Date Added</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  {editingProduct === product.id ? (
                    // Edit Mode
                    <>
                      <td>{product.id}</td>
                      <td>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          style={{ width: "100%", padding: "4px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editForm.category}
                          onChange={(e) =>
                            setEditForm({ ...editForm, category: e.target.value })
                          }
                          style={{ width: "100%", padding: "4px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editForm.subCategory || ""}
                          onChange={(e) =>
                            setEditForm({ ...editForm, subCategory: e.target.value })
                          }
                          style={{ width: "100%", padding: "4px" }}
                          placeholder="Sub-category"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={editForm.purchasePrice}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              purchasePrice: Number(e.target.value),
                            })
                          }
                          style={{ width: "100%", padding: "4px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={editForm.sellingPrice}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              sellingPrice: Number(e.target.value),
                            })
                          }
                          style={{ width: "100%", padding: "4px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={editForm.stock}
                          onChange={(e) =>
                            setEditForm({ ...editForm, stock: Number(e.target.value) })
                          }
                          style={{ width: "100%", padding: "4px" }}
                        />
                      </td>
                      <td>₨{editForm.sellingPrice - editForm.purchasePrice}</td>
                      <td>{product.dateAdded}</td>
                      <td>{getStockBadge(editForm.stock)}</td>
                      <td>
                        <button
                          onClick={handleSaveEdit}
                          className="btn btn-success btn-sm"
                          style={{ marginRight: "4px" }}
                        >
                          ✓
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn btn-danger btn-sm"
                        >
                          ✕
                        </button>
                      </td>
                    </>
                  ) : (
                    // View Mode
                    <>
                      <td>{product.id}</td>
                      <td>
                        <strong>{product.name}</strong>
                      </td>
                      <td>{product.category}</td>
                      <td>
                        <span className="badge badge-info" style={{ fontSize: "11px" }}>
                          {product.subCategory || "N/A"}
                        </span>
                      </td>
                      <td>₨{product.purchasePrice.toLocaleString()}</td>
                      <td>₨{product.sellingPrice.toLocaleString()}</td>
                      <td>
                        <strong>{product.stock}</strong>
                      </td>
                      <td style={{ color: "var(--success-color)", fontWeight: "bold" }}>
                        ₨{(product.sellingPrice - product.purchasePrice).toLocaleString()}
                      </td>
                      <td>{product.dateAdded}</td>
                      <td>{getStockBadge(product.stock)}</td>
                      <td>
                        <button
                          onClick={() => handleEdit(product)}
                          className="btn btn-warning btn-sm"
                          style={{ marginRight: "4px" }}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="btn btn-danger btn-sm"
                        >
                          🗑️
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "64px" }}>📦</span>
            <h3>No Products Found</h3>
            <p>
              {searchQuery
                ? "Try a different search term"
                : "Start by adding some products"}
            </p>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="section">
        <div className="section-header">
          <h3>📊 Inventory Summary</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Total Products</h3>
            </div>
            <div className="stat-value">{products.length}</div>
          </div>
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Total Items in Stock</h3>
            </div>
            <div className="stat-value">
              {products.reduce((sum, p) => sum + p.stock, 0)}
            </div>
          </div>
          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Low Stock Items</h3>
            </div>
            <div className="stat-value">
              {products.filter((p) => p.stock < 5).length}
            </div>
          </div>
          <div className="stat-card danger">
            <div className="stat-card-header">
              <h3>Total Inventory Value</h3>
            </div>
            <div className="stat-value">
              ₨
              {products
                .reduce((sum, p) => sum + p.purchasePrice * p.stock, 0)
                .toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
