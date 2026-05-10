import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TrustContext } from "../context/TrustContext";
import TrustGraph from "./TrustGraph";
import StepUpAuth from "./StepUpAuth";
import "./trustscore.css";

export default function TrustScore() {
  const navigate = useNavigate();

  const {
    trustScore,
    setTrustScore,
    riskReason,
    addLog,
    showStepUp,
    setShowStepUp,
  } = useContext(TrustContext);

  const [history, setHistory] = useState([]);

  // 🔐 Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const loggedIn = localStorage.getItem("loggedIn");
    if (!token || !loggedIn) navigate("/login", { replace: true });
  }, [navigate]);

  // 📈 Update graph history safely
  useEffect(() => {
    const score = trustScore ?? 0; // default to 0
    setHistory((prev) => [...prev.slice(-9), score]);
  }, [trustScore]);
  useEffect(() => {
  if ((trustScore ?? 0) < 40) {
    setShowStepUp(true);
  }
}, [trustScore, setShowStepUp]);
useEffect(() => {
  if (trustScore < 40) {
    addLog("High risk detected → Step-up triggered");
  }
}, [trustScore, addLog]);

  const score = trustScore ?? 0;
  const trustLevel = score >= 70 ? "High" : score >= 40 ? "Medium" : "Low";
  const trustColor = score >= 70 ? "green" : score >= 40 ? "orange" : "red";

  return (
    <div className="trust-container">
      <h2>ShadowAuth Trust Score</h2>

      <progress value={score} max="100"></progress>

      <p className="trust-text">
        Trust Level: <b style={{ color: trustColor }}>{trustLevel}</b>
      </p>
      

      <p className="trust-desc">
        {score >= 40
          ? "User behavior matches normal usage pattern."
          : "⚠ Suspicious behavior detected. Verification required."}
      </p>

      <p className="risk-text">
        Risk Reason: <b>{riskReason || "None"}</b>
      </p>

      {/* 📈 Trust Graph */}
      <div className="trust-graph">
        <h4 style={{ marginBottom: "20px" }}>Trust Trend</h4>
        <TrustGraph history={history} />
      </div>

      {/* 🔐 Step-Up Authentication */}
      {showStepUp && (
        <StepUpAuth
          onSuccess={() => {
            addLog("Step-up authentication successful.");
            setTrustScore(85);
            setShowStepUp(false);
          }}
          onFail={() => {
            addLog("Session terminated due to high risk.");
            localStorage.clear();
            navigate("/login", { replace: true });
          }}
        />
      )}
    </div>
  );
}