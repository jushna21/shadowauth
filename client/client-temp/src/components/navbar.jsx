import logo from "../assets/logo.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  // Hide navbar on login page
  if (location.pathname === "/login") {
    return null;
  }

  const handleLogout = () => {

    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {

      // Remove authentication data
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Redirect to login
      navigate("/login");

    }

  };

  return (

    <div className="navbar">

      {/* Logo */}
      <div className="logo-section" onClick={() => navigate("/")}>
        <img src={logo} alt="ShadowBank Logo" className="logo-img" />
        <span className="logo-text">ShadowBank</span>
      </div>


      {/* Navigation Links */}
      <div className="nav-links">

        <Link to="/">Dashboard</Link>
        <Link to="/balance">Balance</Link>
        <Link to="/transfer">Transfer</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/trust">Trust</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/support">Support</Link>
        <Link to="/logs">Security Logs</Link>

      </div>


      {/* Logout Button */}
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

    </div>

  );
}