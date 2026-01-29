import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const CategoryManagement = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useContext(AppContext);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    subCategories: [],
  });
  const [subCategoryInput, setSubCategoryInput] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddSubCategory = () => {
    if (subCategoryInput.trim()) {
      setFormData({
        ...formData,
        subCategories: [...formData.subCategories, subCategoryInput.trim()],
      });
      setSubCategoryInput("");
    }
  };

  const handleRemoveSubCategory = (index) => {
    setFormData({
      ...formData,
      subCategories: formData.subCategories.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter category name!");
      return;
    }

    if (editingCategory) {
      await updateCategory(editingCategory.id, formData);
    } else {
      await addCategory(formData);
    }

    resetForm();
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      subCategories: category.subCategories || [],
    });
    setShowForm(true);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete category "${name}"?\n\nNote: You cannot delete a category if products are using it.`)) {
      await deleteCategory(id);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      subCategories: [],
    });
    setSubCategoryInput("");
    setEditingCategory(null);
    setShowForm(false);
  };

  return (
    <div>
      {/* Header with Add Button */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "600", color: "var(--primary-color)", marginBottom: "4px" }}>
            🏷️ Category Management
          </h2>
          <p style={{ fontSize: "14px", color: "var(--text-light)" }}>
            Add, edit, or delete product categories and their subcategories
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? "✕ Cancel" : "➕ Add Category"}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="form-container" style={{ marginBottom: "24px" }}>
          <div className="form-header">
            <h2>{editingCategory ? "✏️ Edit Category" : "➕ Add New Category"}</h2>
            <p>Define category name and optional subcategories</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">
                Category Name <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Chargers, Cables, Headphones"
                required
              />
            </div>

            {/* SubCategories Section */}
            <div className="form-group">
              <label>Subcategories (Optional)</label>
              <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                <input
                  type="text"
                  value={subCategoryInput}
                  onChange={(e) => setSubCategoryInput(e.target.value)}
                  placeholder="Enter subcategory name"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSubCategory();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddSubCategory}
                  className="btn btn-success"
                  style={{ whiteSpace: "nowrap" }}
                >
                  ➕ Add
                </button>
              </div>

              {/* Display Added Subcategories */}
              {formData.subCategories.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                  {formData.subCategories.map((sub, index) => (
                    <div
                      key={index}
                      className="badge badge-info"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "6px 12px",
                        fontSize: "14px",
                      }}
                    >
                      <span>{sub}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSubCategory(index)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "inherit",
                          cursor: "pointer",
                          fontSize: "16px",
                          padding: "0",
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-success">
                {editingCategory ? "💾 Update Category" : "➕ Add Category"}
              </button>
              <button type="button" onClick={resetForm} className="btn btn-danger">
                ✕ Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div className="table-container">
        <div className="table-header">
          <h2>📋 All Categories ({categories.length})</h2>
        </div>

        {categories.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th style={{ width: "5%" }}>#</th>
                <th style={{ width: "25%" }}>Category Name</th>
                <th style={{ width: "50%" }}>Subcategories</th>
                <th style={{ width: "20%", textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category, index) => (
                <tr key={category.id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong style={{ color: "var(--primary-color)" }}>
                      {category.name}
                    </strong>
                  </td>
                  <td>
                    {category.subCategories && category.subCategories.length > 0 ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {category.subCategories.map((sub, idx) => (
                          <span key={idx} className="badge badge-info">
                            {sub}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span style={{ color: "var(--text-light)", fontStyle: "italic" }}>
                        No subcategories
                      </span>
                    )}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                      <button
                        onClick={() => handleEdit(category)}
                        className="btn btn-warning btn-sm"
                        title="Edit Category"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(category.id, category.name)}
                        className="btn btn-danger btn-sm"
                        title="Delete Category"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>📂</div>
            <h3>No Categories Found</h3>
            <p>Click "Add Category" to create your first category</p>
          </div>
        )}
      </div>

      {/* Info Alert */}
      <div className="alert alert-info" style={{ marginTop: "24px" }}>
        <span style={{ fontSize: "24px" }}>💡</span>
        <div>
          <strong>How to use Categories:</strong>
          <ul style={{ marginTop: "8px", marginLeft: "20px", fontSize: "14px" }}>
            <li>Add categories to organize your products better</li>
            <li>Subcategories are optional but help in detailed classification</li>
            <li>Categories will appear in the "Add Product" dropdown menu</li>
            <li>You cannot delete a category if products are using it</li>
            <li>Editing a category name will update all products using that category</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CategoryManagement;
