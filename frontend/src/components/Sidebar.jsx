import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ isMobileOpen, toggleMobileMenu }) => {
  const menuItems = [
    { path: "/", label: "📊 Dashboard", icon: "📊" },
    { path: "/mobiles", label: "📱 Mobile Models", icon: "📱" },
    { path: "/products", label: "📦 Products", icon: "📦" },
    { path: "/add-product", label: "➕ Add Product", icon: "➕" },
    { path: "/categories", label: "🏷️ Categories", icon: "🏷️" },
    { path: "/sales", label: "💰 Sales", icon: "💰" },
    { path: "/transactions", label: "💳 Deposit/Withdraw", icon: "💳" },
    { path: "/reports", label: "📈 Reports", icon: "📈" },
    { path: "/settings", label: "⚙️ Settings", icon: "⚙️" },
  ];

  const handleNavClick = () => {
    // Close mobile menu when navigating
    if (window.innerWidth <= 768 && toggleMobileMenu) {
      toggleMobileMenu();
    }
  };

  return (
    <div className={`sidebar ${isMobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-header">
        <h2>📱 Bilal Mobile Shop</h2>
        <p>Inventory Management System</p>
      </div>
      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? "active" : "")}
            end={item.path === "/"}
            onClick={handleNavClick}
          >
            <span>{item.icon}</span>
            <span>{item.label.replace(item.icon, "").trim()}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
