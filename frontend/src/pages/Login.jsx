import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(formData);
      
      if (response.data.success) {
        // Store token and user info in localStorage
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        
        toast.success("Login successful! Welcome back!");
        
        // Redirect to dashboard
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container" style={{
      minHeight: "100vh",
      display: "flex",
      position: "relative",
      overflow: "hidden",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    }}>
      {/* Left Side - Branding & Info */}
      <div className="login-left" style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px",
        color: "white",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Animated Background Elements */}
        <div style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          top: "-100px",
          left: "-100px",
          animation: "float 6s ease-in-out infinite",
        }}></div>
        
        <div style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          bottom: "-50px",
          left: "20%",
          animation: "float 8s ease-in-out infinite",
        }}></div>

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "500px" }}>
          {/* Logo/Icon */}
          <div style={{
            fontSize: "120px",
            marginBottom: "30px",
            animation: "bounce 2s ease-in-out infinite",
          }}>
            📱
          </div>

          {/* Brand Name */}
          <h1 style={{
            fontSize: "48px",
            fontWeight: "800",
            marginBottom: "20px",
            textShadow: "2px 2px 10px rgba(0,0,0,0.2)",
            letterSpacing: "-1px",
          }}>
            Bilal Mobile Shop
          </h1>

          <div style={{
            width: "80px",
            height: "4px",
            background: "white",
            margin: "0 auto 30px",
            borderRadius: "2px",
          }}></div>

          {/* Tagline */}
          <p style={{
            fontSize: "24px",
            fontWeight: "300",
            marginBottom: "40px",
            opacity: 0.95,
          }}>
            Inventory Management System
          </p>

          {/* Features */}
          <div style={{ textAlign: "left", marginTop: "60px" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                marginRight: "20px",
              }}>📊</div>
              <div>
                <h3 style={{ fontSize: "18px", marginBottom: "5px" }}>Real-time Analytics</h3>
                <p style={{ fontSize: "14px", opacity: 0.8 }}>Track sales and inventory instantly</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                marginRight: "20px",
              }}>🔒</div>
              <div>
                <h3 style={{ fontSize: "18px", marginBottom: "5px" }}>Secure & Protected</h3>
                <p style={{ fontSize: "14px", opacity: 0.8 }}>Your data is safe with us</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                marginRight: "20px",
              }}>⚡</div>
              <div>
                <h3 style={{ fontSize: "18px", marginBottom: "5px" }}>Fast & Efficient</h3>
                <p style={{ fontSize: "14px", opacity: 0.8 }}>Manage your business with ease</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Divider */}
      <div style={{
        position: "absolute",
        top: 0,
        right: "40%",
        width: "200px",
        height: "100%",
        background: "white",
        clipPath: "ellipse(50% 100% at 100% 50%)",
        zIndex: 2,
      }}></div>

      {/* Right Side - Login Form */}
      <div className="login-right" style={{
        flex: "0 0 40%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "white",
        position: "relative",
        zIndex: 3,
        padding: "40px",
      }}>
        <div className="login-form-container" style={{
          width: "100%",
          maxWidth: "400px",
        }}>
          {/* Welcome Text */}
          <div className="login-welcome" style={{ marginBottom: "40px" }}>
            <h2 style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#2c3e50",
              marginBottom: "10px",
            }}>
              Welcome Back! 👋
            </h2>
            <p style={{
              fontSize: "15px",
              color: "#7f8c8d",
            }}>
              Please login to your account to continue
            </p>
          </div>

          {/* Login Form */}
          <form className="login-form" onSubmit={handleSubmit}>
            <div style={{ marginBottom: "24px" }}>
              <label style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "600",
                color: "#2c3e50",
                marginBottom: "8px",
              }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "18px",
                }}>📧</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px 14px 50px",
                    fontSize: "15px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "12px",
                    transition: "all 0.3s ease",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#667eea";
                    e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "600",
                color: "#2c3e50",
                marginBottom: "8px",
              }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "18px",
                }}>🔐</span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px 14px 50px",
                    fontSize: "15px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "12px",
                    transition: "all 0.3s ease",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#667eea";
                    e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px",
                fontSize: "16px",
                fontWeight: "600",
                color: "white",
                background: loading ? "#95a5a6" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                border: "none",
                borderRadius: "12px",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                transform: loading ? "none" : "translateY(0)",
                boxShadow: loading ? "none" : "0 4px 15px rgba(102, 126, 234, 0.3)",
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.3)";
                }
              }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                  <span style={{ 
                    width: "20px", 
                    height: "20px", 
                    border: "3px solid rgba(255,255,255,0.3)",
                    borderTop: "3px solid white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                  }}></span>
                  Logging in...
                </span>
              ) : (
                "Login to Dashboard"
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="login-security" style={{
            marginTop: "30px",
            padding: "16px",
            background: "linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}>
            <span style={{ fontSize: "24px" }}>🛡️</span>
            <p style={{
              fontSize: "13px",
              color: "#7f8c8d",
              margin: 0,
            }}>
              Secure login for authorized personnel only. Your session is encrypted and protected.
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Mobile Responsive Styles for Login */
        @media (max-width: 768px) {
          .login-container {
            flex-direction: column !important;
          }
          
          .login-left {
            display: none !important;
          }
          
          .login-right {
            flex: 1 !important;
            padding: 24px !important;
          }
          
          .login-form-container {
            max-width: 100% !important;
          }
          
          .login-welcome h2 {
            font-size: 24px !important;
          }
          
          .login-welcome p {
            font-size: 14px !important;
          }
        }

        @media (max-width: 480px) {
          .login-right {
            padding: 20px !important;
          }
          
          .login-welcome h2 {
            font-size: 22px !important;
          }
          
          .login-form input {
            padding: 12px 14px 12px 45px !important;
            font-size: 14px !important;
          }
          
          .login-form button {
            padding: 14px !important;
            font-size: 15px !important;
          }
          
          .login-security {
            padding: 12px !important;
            font-size: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
