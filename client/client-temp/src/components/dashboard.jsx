import useAutoLogout from "../utils/useAutoLogout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true); // 🔹 loading/auth check

  // 🔐 Protect dashboard (login required)
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("loggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      setCheckingAuth(false); // ✅ user is logged in, stop loading
    }
  }, [navigate]);

  useAutoLogout();

  if (checkingAuth) return null; // or a loading spinner

  return (
    <div className="dashboard">
      <h2>Welcome to ShadowBank</h2>

      <div className="dashboard-grid">
        <div className="card" onClick={() => navigate("/balance")}>
          Account Balance
        </div>

        <div className="card" onClick={() => navigate("/transfer")}>
          Transfer Money
        </div>

        <div className="card" onClick={() => navigate("/trust")}>
          Trust Score
        </div>

        <div className="card" onClick={() => navigate("/transactions")}>
          Recent Transactions
        </div>
      </div>
    </div>
  );
}