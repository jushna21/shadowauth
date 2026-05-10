import React, { useEffect, useState } from "react";
import "./transactions.css";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = () => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/transactions", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // ✅ send JWT
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const txArray = Array.isArray(data) ? data : data.transactions || [];
        setTransactions(txArray);
      })
      .catch((err) => {
        console.error("Error fetching transactions:", err);
        setTransactions([]); // reset to empty array on error
      });
  };

  useEffect(() => {
    fetchTransactions();
    const interval = setInterval(fetchTransactions, 3000); // auto-refresh
    return () => clearInterval(interval);
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";
    const d = new Date(date);
    if (isNaN(d)) return "N/A";
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  };

  const txArray = Array.isArray(transactions) ? transactions : [];
  const hasHighRisk = txArray.some((t) => t.riskLevel === "High");
  const hasDrift = txArray.some((t) => t.driftDetected);

  return (
    <div className="transactions-wrapper">
      <div className="transactions-card">
        <div className="transactions-header">
          <h2>Recent Transactions</h2>
          <button className="view-all-btn" onClick={fetchTransactions}>
            Refresh
          </button>
        </div>

        {hasHighRisk && <div className="fraud-alert">⚠ High Risk Transactions Detected</div>}
        {hasDrift && <div className="drift-alert">⚠ Behavioral Drift Detected</div>}

        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>User</th>
              <th>Device</th>
              <th>Location</th>
              <th>Amount</th>
              <th>Risk</th>
              <th>Drift</th>
              <th>Trust Score</th>
            </tr>
          </thead>

          <tbody>
            {txArray.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No transactions found
                </td>
              </tr>
            ) : (
              txArray.map((t) => (
                <tr key={t._id}>
                  <td>{formatDate(t.createdAt)}</td>
                  <td>{t.userId}</td>
                  <td>{t.device}</td>
                  <td>{t.location}</td>
                  <td>₹{t.amount}</td>
                  <td
                    style={{
                      color:
                        t.riskLevel === "High"
                          ? "red"
                          : t.riskLevel === "Medium"
                          ? "orange"
                          : "green",
                      fontWeight: "bold",
                    }}
                  >
                    {t.riskLevel || "Low"}
                  </td>
                  <td>{t.driftDetected ? "⚠ Drift Detected" : "Normal"}</td>
                  <td>{t.trustScore ?? 100}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}