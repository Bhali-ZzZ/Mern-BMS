import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const AddProduct = () => {
  const { addProduct, categories } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subCategory: "",
    purchasePrice: "",
    sellingPrice: "",
    stock: "",
  });

  // Get subcategories for selected category
  const getSubCategories = () => {
    if (!categories || categories.length === 0) return [];
    const selectedCategory = categories.find(cat => cat.name === formData.category);
    return selectedCategory?.subCategories || [];
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // If category changes, reset subcategory
    if (name === "category") {
      const selectedCat = categories?.find(cat => cat.name === value);
      const hasSubCategories = selectedCat?.subCategories?.length > 0;
      
      setFormData({
        ...formData,
        category: value,
        subCategory: hasSubCategories ? "" : "General",
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const calculateProfit = () => {
    if (formData.sellingPrice && formData.purchasePrice) {
      return Number(formData.sellingPrice) - Number(formData.purchasePrice);
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.category ||
      !formData.subCategory ||
      !formData.purchasePrice ||
      !formData.sellingPrice ||
      !formData.stock
    ) {
      toast.error("Please fill all fields!");
      return;
    }

    if (Number(formData.sellingPrice) <= Number(formData.purchasePrice)) {
      toast.error("Selling price must be greater than purchase price!");
      return;
    }

    if (Number(formData.stock) < 0) {
      toast.error("Stock quantity cannot be negative!");
      return;
    }

    // Add product
    addProduct({
      name: formData.name,
      category: formData.category,
      subCategory: formData.subCategory,
      purchasePrice: Number(formData.purchasePrice),
      sellingPrice: Number(formData.sellingPrice),
      stock: Number(formData.stock),
    });

    toast.success(`${formData.name} added successfully!`);

    // Reset form
    setFormData({
      name: "",
      category: "",
      subCategory: "",
      purchasePrice: "",
      sellingPrice: "",
      stock: "",
    });

    // Optional: Navigate to products page
    setTimeout(() => {
      navigate("/products");
    }, 1500);
  };

  return (
    <div>
      <div className="form-container">
        <div className="form-header">
          <h2>➕ Add New Product</h2>
          <p>Fill in the details to add a new product to your inventory</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">
                Product Name <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., USB Type-C Cable"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">
                Category <span style={{ color: "red" }}>*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                {categories && categories.length > 0 ? (
                  categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))
                ) : (
                  <option value="" disabled>Loading categories...</option>
                )}
              </select>
              <small style={{ fontSize: "12px", color: "var(--text-light)", marginTop: "4px", display: "block" }}>
                💡 Manage categories from <Link to="/categories" style={{ color: "var(--secondary-color)" }}>Category Management</Link>
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="subCategory">
                Sub-Category <span style={{ color: "red" }}>*</span>
              </label>
              <select
                id="subCategory"
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                required
                disabled={!formData.category}
              >
                {!formData.category ? (
                  <option value="">Select category first</option>
                ) : getSubCategories().length > 0 ? (
                  <>
                    <option value="">Select Sub-Category</option>
                    {getSubCategories().map((subCat) => (
                      <option key={subCat} value={subCat}>
                        {subCat}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value="General">General (No subcategories)</option>
                )}
              </select>
              {formData.category && getSubCategories().length === 0 && (
                <small style={{ fontSize: "12px", color: "var(--info-color)", marginTop: "4px", display: "block" }}>
                  💡 No subcategories defined for this category. "General" is auto-selected.
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="purchasePrice">
                Purchase Price (₨) <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                id="purchasePrice"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                placeholder="Enter purchase price"
                min="0"
                step="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sellingPrice">
                Selling Price (₨) <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                id="sellingPrice"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleChange}
                placeholder="Enter selling price"
                min="0"
                step="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="stock">
                Stock Quantity <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                id="stock"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Enter stock quantity"
                min="0"
                required
              />
            </div>
          </div>

          {/* Profit Preview */}
          {formData.purchasePrice && formData.sellingPrice && (
            <div className="profit-display">
              <h3>💰 Profit Per Unit</h3>
              <div className="amount">
                ₨{calculateProfit().toLocaleString()}
              </div>
              {calculateProfit() < 0 && (
                <p style={{ marginTop: "8px", fontSize: "14px" }}>
                  ⚠️ Warning: Selling price is lower than purchase price!
                </p>
              )}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              ✓ Add Product
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => navigate("/products")}
            >
              ✕ Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Tips Section */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>💡 Tips for Adding Products</h3>
        </div>
        <div className="alert alert-info" style={{ marginBottom: "16px" }}>
          <span style={{ fontSize: "24px" }}>📱</span>
          <div>
            <strong>Note:</strong> For mobile-specific accessories (Tempered Glass and Back Covers),
            please use the <Link to="/mobiles" style={{ color: "inherit", fontWeight: "bold", textDecoration: "underline" }}>
              Mobile Models
            </Link> page. This page is for general products only.
          </div>
        </div>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
          <li>Make sure the product name is clear and descriptive</li>
          <li>Choose the appropriate category and sub-category</li>
          <li>Double-check purchase and selling prices for accuracy</li>
          <li>Ensure selling price is higher than purchase price for profit</li>
          <li>Set initial stock quantity accurately</li>
          <li>You can edit product details later from the Products page</li>
        </ul>
      </div>
    </div>
  );
};

export default AddProduct;
