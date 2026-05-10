import { useState } from "react";
import "./stepup.css";

export default function StepUpAuth({ onSuccess, onFail }) {
  const [password, setPassword] = useState("");

  const handleVerify = () => {
    // Demo password check
    if (password === "1234") {
      alert("Re-authentication successful ✅");
      onSuccess();
    } else {
      alert("Verification failed ❌");
      onFail();
    }
  };

  return (
    <div className="stepup-overlay">
      <div className="stepup-card">
        <h3>🔐 Identity Verification</h3>
        <p className="stepup-text">
          Unusual activity detected.  
          Please re-authenticate to continue your session.
        </p>

        <input
          type="password"
          placeholder="Re-enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="stepup-actions">
          <button className="verify-btn" onClick={handleVerify}>
            Verify
          </button>
          <button className="logout-btn" onClick={onFail}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
