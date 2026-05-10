import React, { useEffect, useState } from "react";
import "./balance.css";

export default function Balance() {

  const [trustScore, setTrustScore] = useState(100);

  useEffect(() => {

    fetch("http://localhost:5000/api/transactions/trust")
      .then((res) => res.json())
      .then((data) => {
        setTrustScore(data.trustScore);
      })
      .catch((err) => console.error(err));

  }, []);   

  // Calculate trust level text
  const getTrustLevel = () => {
    if (trustScore > 70) return "High";
    if (trustScore > 40) return "Medium";
    return "Low";
  };

  return (
    <div className="balance-container">

      <h2 className="balance-title">Account Balance</h2>

      <div className="balance-amount">₹ 45,250</div>
      <p className="balance-subtext">Updated just now</p>

      <div className="balance-card">
        <p>Account Type: Savings</p>
        <p>Status: Active</p>
      </div>

      {/* ShadowAuth Trust Indicator */}

      <div style={{ marginTop: "25px" }}>
        <h3>User Trust Score</h3>

        {/* Dynamic Trust Graph */}
        <progress value={trustScore} max="100"></progress>

        <p style={{ marginTop: "10px", fontWeight: "bold" }}>
          Trust Score: {trustScore}
        </p>

        <p style={{ fontWeight: "bold" }}>
          Trust Level: {getTrustLevel()}
        </p>

      </div>

    </div>
  );
}