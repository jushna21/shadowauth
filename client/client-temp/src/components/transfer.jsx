import React, { useContext, useState, useEffect } from "react";
import { TrustContext } from "../context/TrustContext";
import useBehaviorTracking from "../hooks/useBehaviorTracking";
import "./transfer.css";

const Transfer = () => {

  const {
    trustScore,
    setTrustScore,
    addLog,
    setShowStepUp,
    stepUpCooldown,
    setStepUpCooldown
  } = useContext(TrustContext);

  const [recipient, setRecipient] = useState("");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  

  const {
    mouseMovement,
    keystrokes,
    idleTime,
    typingSpeed
  } = useBehaviorTracking();

  const balance = 25000;

  const getRiskLevel = () => {
    const score = Number(trustScore) || 0;
    if (score >= 70) return "Low";
    if (score >= 40) return "Medium";
    return "High";
  };

  // 🔐 TYPING DRIFT DETECTION
  useEffect(() => {

    if (!typingSpeed||stepUpCooldown) return;

    const BASELINE = 3;
    const drift = Math.abs(Number(typingSpeed) - BASELINE);

    // 🟡 Mild anomaly
    if (drift > 1.5 && drift <= 2.5) {
      setTrustScore(prev => Math.max((Number(prev) || 0) - 5, 0));
    }

    // 🔴 Strong anomaly
    if (drift > 2.5) {
      addLog("Typing speed anomaly detected 🚨");

      setTrustScore(prev => {
        const newScore = Math.max((Number(prev) || 0) - 20, 0);

        if (newScore < 40) {
          setShowStepUp(true);
          setStepUpCooldown(true);
        }

        return newScore;
      });
    }

  }, [typingSpeed, stepUpCooldown, addLog, setTrustScore, setShowStepUp, setStepUpCooldown]);

  // 🔐 IDLE DETECTION (SEPARATE EFFECT)
  useEffect(() => {

    if (idleTime > 5 && !stepUpCooldown) {

      addLog("User inactive - possible risk");

      setTrustScore(prev => {
        const newScore = Math.max((Number(prev) || 0) - 15, 0);

        if (newScore < 40) {
          setShowStepUp(true);
          setStepUpCooldown(true);
        }

        return newScore;
      });
    }

  }, [idleTime, stepUpCooldown, addLog, setTrustScore, setShowStepUp, setStepUpCooldown]);

  const handleTransfer = async () => {

    if (!recipient || !account || !amount) {
      alert("Please fill all fields.");
      return;
    }

    const safeTrust = Number(trustScore) || 0;

    if (safeTrust < 40) {
      addLog("Transfer blocked due to low trust score.");
      alert("⚠ Transfer blocked due to suspicious activity.");
      return;
    }

    if (Number(amount) > balance) {
      alert("Insufficient balance.");
      return;
    }

    try {

      setLoading(true);

      const transaction = {
        userId: "123",
        amount: Number(amount),
        location: "India",
        device: "Web",
        mouseMovement,
        keystrokes,
        idleTime,
        typingSpeed
      };
      

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/transactions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(transaction)
        }
      );

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      console.log("API Response:", data);

      const safeScore = Number(data.trustScore);

      // Prevent backend override issue
      if (!isNaN(safeScore)) {
        setTrustScore(prev => Math.min(prev, safeScore));
      }

      if (safeScore < 40) {
        setShowStepUp(true);
      }

      addLog(`₹${amount} transferred to ${recipient}`);

      setSuccessMessage(`₹${amount} successfully sent to ${recipient}`);

      setRecipient("");
      setAccount("");
      setAmount("");

      setTimeout(() => {
        setSuccessMessage("");
      }, 4000);

    } catch (error) {

      console.error("Transfer error:", error);
      alert("Transfer failed. Please try again.");

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="transfer-wrapper">

      <div className="transfer-container">

        {/* 🔐 SECURITY BAR */}
        <div className="security-bar">

          <div>
            <strong>Trust Score:</strong> {Number(trustScore) || 0}
          </div>

          <div className={`risk-badge ${getRiskLevel().toLowerCase()}`}>
            {getRiskLevel()} Risk
          </div>

          <div>
            <strong>Balance:</strong> ₹{balance}
          </div>

        </div>

        {(Number(trustScore) || 0) < 40 && (
          <div className="warning-banner">
            ⚠ Suspicious activity detected. Verification required.
          </div>
        )}

        <div className="transfer-card">

          <h2>Secure Money Transfer</h2>

          <div className="form-group">
            <label>Recipient Name</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Enter recipient name"
            />
          </div>

          <div className="form-group">
            <label>Account Number</label>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="Enter account number"
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>

          <button
            className="primary-btn"
            onClick={handleTransfer}
            disabled={loading}
          >
            {loading ? "Processing..." : "Confirm Transfer"}
          </button>

          {successMessage && (
            <div className="success-box">
              ✅ {successMessage}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Transfer;