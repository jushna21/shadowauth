import React, { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TrustContext } from "../context/TrustContext";
import StepUpAuth from "./StepUpAuth";

export default function GlobalStepUp() {
  const { showStepUp, setShowStepUp, setTrustScore, addLog } =
    useContext(TrustContext);
  const navigate = useNavigate();
  const location = useLocation(); // get current path

  // Don't show Step-Up on login page
  if (!showStepUp || location.pathname === "/login") return null;

  return (
    <StepUpAuth
      onSuccess={() => {
        addLog("Step-up authentication successful.");
        setTrustScore(85); // restore trust
        setShowStepUp(false);
      }}
      onFail={() => {
        addLog("Session terminated due to high risk.");
        localStorage.clear();
        setShowStepUp(false);
        navigate("/login");
      }}
    />
  );
}