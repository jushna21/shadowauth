import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AUTO_LOGOUT_TIME = 2 * 60 * 1000; // 2 minutes

export default function useAutoLogout() {

  const navigate = useNavigate();

  useEffect(() => {

    let timeout;

    const resetTimer = () => {

      clearTimeout(timeout);

      timeout = setTimeout(() => {

        alert("Session expired due to inactivity 🔒");

        // Remove authentication data
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

      }, AUTO_LOGOUT_TIME);

    };

    // Detect user activity
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);
    window.addEventListener("scroll", resetTimer);

    resetTimer();

    return () => {
      clearTimeout(timeout);

      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
      window.removeEventListener("scroll", resetTimer);
    };

  }, [navigate]);

}