import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // If token exists → redirect to dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/", { replace: true });
  }, [navigate]);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ Save JWT token and user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", email);
      localStorage.setItem("loggedIn", "true"); // used by Dashboard.jsx

      // ✅ Redirect to dashboard AFTER token is saved
      navigate("/", { replace: true });
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="login-container">
      {/* Left panel */}
      <div className="bank-info">
        <h1>Welcome to ShadowBank</h1>
        <p>
          Experience secure, intelligent, and continuous authentication
          powered by ShadowAuth technology.
        </p>
      </div>

      {/* Login card */}
      <div className="login-card">
        <h2 className="bank-title">
          <span className="bank-logo">🏦</span> ShadowBank
        </h2>
        <p className="bank-subtitle">Secure Digital Banking</p>

        {error && <div className="error-box">{error}</div>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Authenticating..." : "Login"}
        </button>

        <p className="forgot-password"></p>
        <p className="secure-text">Protected by ShadowAuth Intelligent Security</p>
      </div>
    </div>
  );
}