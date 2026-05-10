import React, { useContext, useState } from "react";
import { TrustContext } from "../context/TrustContext";

const StepUpModal = () => {
  const { showStepUp, setShowStepUp, setTrustScore, addLog } =
    useContext(TrustContext);
  const { setStepUpCooldown } = useContext(TrustContext);

  const [password, setPassword] = useState("");

  const handleVerify = () => {
    if (password === "admin123") {
      setTrustScore(80);
      addLog("Step-up successful.");
      setShowStepUp(false);
      setTimeout(() => {
  setStepUpCooldown(false);
}, 5000);
    } else {
      addLog("Step-up failed. Session terminated.");
      window.location.href = "/";
    }
  };

  if (!showStepUp) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Identity Verification</h2>
        <input
          type="password"
          placeholder="Re-enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleVerify}>Verify</button>
      </div>
    </div>
  );
};

export default StepUpModal;
