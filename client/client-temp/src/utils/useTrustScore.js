import { useEffect, useState } from "react";

export default function useTrustScore() {
  const [trustScore, setTrustScore] = useState(
    Number(localStorage.getItem("trustScore")) || 100
  );

  useEffect(() => {
    let inactivityTimer;

    const reduceTrust = () => {
      setTrustScore((prev) => Math.max(prev - 5, 0));
    };

    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(reduceTrust, 30000); // 30 sec inactivity
    };

    const normalActivity = () => {
      setTrustScore((prev) => Math.min(prev + 1, 100));
      resetTimer();
    };

    window.addEventListener("mousemove", normalActivity);
    window.addEventListener("keydown", normalActivity);
    window.addEventListener("click", normalActivity);

    resetTimer();

    return () => {
      clearTimeout(inactivityTimer);
      window.removeEventListener("mousemove", normalActivity);
      window.removeEventListener("keydown", normalActivity);
      window.removeEventListener("click", normalActivity);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("trustScore", trustScore);
  }, [trustScore]);

  return trustScore;
}
