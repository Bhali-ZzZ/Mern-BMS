import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const DepositWithdraw = () => {
  const { transactions, addTransaction, calculateTransactionProfit, settings } =
    useContext(AppContext);

  const [formData, setFormData] = useState({
    type: "deposit",
    service: "",
    amount: "",
  });

  const services = ["JazzCash", "Easypaisa", "Bank"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getCalculatedProfit = () => {
    if (formData.amount && Number(formData.amount) > 0) {
      const transactionType = formData.type === "deposit" ? "Deposit" : "Withdraw";
      return calculateTransactionProfit(Number(formData.amount), transactionType);
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.service || !formData.amount) {
      toast.error("Please fill all fields!");
      return;
    }

    if (Number(formData.amount) <= 0) {
      toast.error("Amount must be greater than 0!");
      return;
    }

    const profit = getCalculatedProfit();

    addTransaction({
      type: formData.type === "deposit" ? "Deposit" : "Withdraw",
      method: formData.service, // Changed from 'service' to 'method'
      amount: Number(formData.amount),
      profit: profit,
    });

    toast.success(
      `${formData.type === "deposit" ? "Deposit" : "Withdrawal"} of ₨${Number(
        formData.amount
      ).toLocaleString()} recorded! Profit: ₨${profit}`
    );

    // Reset form
    setFormData({
      type: "deposit",
      service: "",
      amount: "",
    });
  };

  return (
    <div>
      {/* Transaction Form */}
      <div className="form-container">
        <div className="form-header">
          <h2>💳 Deposit / Withdraw Transaction</h2>
          <p>Record money transactions and earn profit automatically</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="type">
                Transaction Type <span style={{ color: "red" }}>*</span>
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="deposit">💵 Deposit (₨{settings.depositProfitPer1000} profit per ₨1000)</option>
                <option value="withdraw">💸 Withdraw (₨{settings.withdrawProfitPer1000} profit per ₨1000)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="service">
                Service <span style={{ color: "red" }}>*</span>
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select Service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="amount">
                Amount (₨) <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                min="1"
                step="1"
                required
              />
            </div>
          </div>

          {/* Profit Preview */}
          {formData.amount && Number(formData.amount) > 0 && (
            <div>
              <div className="alert alert-info">
                <span style={{ fontSize: "24px" }}>💡</span>
                <div>
                  <strong>Profit Calculation</strong>
                  <br />
                  <span style={{ fontSize: "14px" }}>
                    {formData.type === "deposit"
                      ? `Deposit Rate: ₨${settings.depositProfitPer1000} per ₨1000`
                      : `Withdraw Rate: ₨${settings.withdrawProfitPer1000} per ₨1000`}
                  </span>
                  <br />
                  <span style={{ fontSize: "14px" }}>
                    For ₨{Number(formData.amount).toLocaleString()}: 
                    {Math.ceil(Number(formData.amount) / 1000)} × ₨
                    {formData.type === "deposit" ? settings.depositProfitPer1000 : settings.withdrawProfitPer1000} = ₨
                    {getCalculatedProfit()}
                  </span>
                </div>
              </div>

              <div className="profit-display">
                <h3>💰 Your Profit from this Transaction</h3>
                <div className="amount">₨{getCalculatedProfit()}</div>
              </div>
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-success">
              ✓ Record Transaction
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() =>
                setFormData({ type: "deposit", service: "", amount: "" })
              }
            >
              ✕ Clear
            </button>
          </div>
        </form>
      </div>

      {/* Profit Rules */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>📋 Profit Rules</h3>
        </div>
        <div className="grid-2">
          <div
            style={{
              padding: "16px",
              backgroundColor: "rgba(39, 174, 96, 0.1)",
              borderRadius: "8px",
              borderLeft: "4px solid var(--success-color)",
            }}
          >
            <h4 style={{ marginBottom: "8px", color: "var(--success-color)" }}>
              💵 Deposit Profit
            </h4>
            <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
              • For every ₨1000 deposited = ₨{settings.depositProfitPer1000} profit
              <br />
              • ₨1000-₨1999 = ₨{settings.depositProfitPer1000 * 2} profit
              <br />
              • ₨2000-₨2999 = ₨{settings.depositProfitPer1000 * 3} profit
              <br />• And so on...
            </p>
          </div>
          <div
            style={{
              padding: "16px",
              backgroundColor: "rgba(243, 156, 18, 0.1)",
              borderRadius: "8px",
              borderLeft: "4px solid var(--warning-color)",
            }}
          >
            <h4 style={{ marginBottom: "8px", color: "var(--warning-color)" }}>
              💸 Withdraw Profit
            </h4>
            <p style={{ fontSize: "14px", lineHeight: "1.6" }}>
              • For every ₨1000 withdrawn = ₨{settings.withdrawProfitPer1000} profit
              <br />
              • ₨1000-₨1999 = ₨{settings.withdrawProfitPer1000 * 2} profit
              <br />
              • ₨2000-₨2999 = ₨{settings.withdrawProfitPer1000 * 3} profit
              <br />• And so on...
            </p>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="table-container" style={{ marginTop: "24px" }}>
        <div className="table-header">
          <h2>📋 Transaction History</h2>
          <div style={{ fontSize: "14px", color: "var(--text-light)" }}>
            Total Transactions: {transactions.length}
          </div>
        </div>

        {transactions.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Profit Earned</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions
                .slice()
                .reverse()
                .map((trans) => (
                  <tr key={trans.id}>
                    <td>{trans.id}</td>
                    <td>
                      <span
                        className={`badge ${
                          trans.type === "Deposit" ? "badge-success" : "badge-warning"
                        }`}
                      >
                        {trans.type === "Deposit" ? "💵" : "💸"} {trans.type}
                      </span>
                    </td>
                    <td>{trans.method}</td>
                    <td>₨{trans.amount.toLocaleString()}</td>
                    <td
                      style={{
                        color: "var(--success-color)",
                        fontWeight: "bold",
                      }}
                    >
                      ₨{trans.profit.toLocaleString()}
                    </td>
                    <td>{trans.date}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "64px" }}>💳</span>
            <h3>No Transactions Recorded</h3>
            <p>Start recording transactions to see history here</p>
          </div>
        )}
      </div>

      {/* Transaction Summary */}
      <div className="section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3>📊 Transaction Summary</h3>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card info">
            <div className="stat-card-header">
              <h3>Total Transactions</h3>
            </div>
            <div className="stat-value">{transactions.length}</div>
          </div>
          <div className="stat-card success">
            <div className="stat-card-header">
              <h3>Total Deposits</h3>
            </div>
            <div className="stat-value">
              ₨
              {transactions
                .filter((t) => t.type === "Deposit")
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </div>
          </div>
          <div className="stat-card warning">
            <div className="stat-card-header">
              <h3>Total Withdrawals</h3>
            </div>
            <div className="stat-value">
              ₨
              {transactions
                .filter((t) => t.type === "Withdraw")
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </div>
          </div>
          <div className="stat-card danger">
            <div className="stat-card-header">
              <h3>Total Profit</h3>
            </div>
            <div className="stat-value">
              ₨{transactions.reduce((sum, t) => sum + t.profit, 0).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepositWithdraw;
