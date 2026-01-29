import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import MobileManagement from "./pages/MobileManagement";
import ProductList from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import CategoryManagement from "./pages/CategoryManagement";
import Sales from "./pages/Sales";
import DepositWithdraw from "./pages/DepositWithdraw";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Layout wrapper component for authenticated pages
  const LayoutWrapper = ({ children }) => (
    <>
      <Sidebar isMobileOpen={isMobileMenuOpen} toggleMobileMenu={toggleMobileMenu} />
      {isMobileMenuOpen && (
        <div className="mobile-overlay active" onClick={closeMobileMenu}></div>
      )}
      <div className="main-content">
        <Navbar toggleMobileMenu={toggleMobileMenu} />
        <div className="content-area">{children}</div>
      </div>
    </>
  );

  return (
    <>
      <Routes>
        {/* Public Route - Login */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes - Require Authentication */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <Dashboard />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/mobiles"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <MobileManagement />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <ProductList />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/add-product"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <AddProduct />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <CategoryManagement />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/sales"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <Sales />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <DepositWithdraw />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <Reports />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <div className="app-container">
                <LayoutWrapper>
                  <Settings />
                </LayoutWrapper>
              </div>
            </ProtectedRoute>
          }
        />
        
        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default App;
