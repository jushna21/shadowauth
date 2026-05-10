import { createContext, useState, useEffect, useCallback, useRef } from "react";

export const TrustContext = createContext();

export const TrustProvider = ({ children }) => {
  const [trustScore, setTrustScore] = useState(100);
  const [riskReason, setRiskReason] = useState("Normal Activity");
  const [logs, setLogs] = useState([]);
  const [showStepUp, setShowStepUp] = useState(false);
  const [stepUpCooldown, setStepUpCooldown] = useState(false);

  // Add log helper
  const addLog = useCallback(
    (message, score = trustScore) => {
      const newLog = {
        time: new Date().toLocaleTimeString(),
        message,
        score,
      };
      setLogs((prev) => [newLog, ...prev]);
    },
    [trustScore]
  );

  // Step-up trigger
  useEffect(() => {
    if (trustScore < 40 && !showStepUp) {
      setShowStepUp(true);
      addLog("Trust dropped below safe threshold", trustScore);
    }
  }, [trustScore, addLog, showStepUp]);

  // -------------------------
  // Auto-behavior tracking
  // -------------------------
  const activityRef = useRef({
    mouseMoves: 0,
    clicks: 0,
    scrolls: 0,
    keyPresses: 0,
    idleTime: 0,
  });

  useEffect(() => {
    const handleMouseMove = () => {
      activityRef.current.mouseMoves += 1;
      activityRef.current.idleTime = 0;
    };
    const handleClick = () => {
      activityRef.current.clicks += 1;
      activityRef.current.idleTime = 0;
    };
    const handleScroll = () => {
      activityRef.current.scrolls += 1;
      activityRef.current.idleTime = 0;
    };
    const handleKeyPress = () => {
      activityRef.current.keyPresses += 1;
      activityRef.current.idleTime = 0;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyPress);

    const interval = setInterval(() => {
      const { mouseMoves, clicks, scrolls, keyPresses } = activityRef.current;

      let scoreChange = 0;
      let reason = "Normal Activity";

      // Idle penalty
      if (mouseMoves + clicks + scrolls + keyPresses === 0) {
        activityRef.current.idleTime += 2;
        scoreChange -= Math.min(activityRef.current.idleTime, 20);
        reason = "User inactive";
      } else {
        scoreChange += Math.min(mouseMoves + clicks + scrolls + keyPresses, 10);
      }

      // Abnormal activity
      if (clicks > 50 || scrolls > 50) {
        scoreChange -= 15;
        reason = "Abnormal activity detected";
      }

      // Update trust score
      setTrustScore((prev) => {
        const newScore = Math.max(0, Math.min(100, prev + scoreChange));
        // Log every update
        addLog(`Trust updated: ${reason}`, newScore);
        return newScore;
      });

      setRiskReason(reason);

      // Reset counters
      activityRef.current.mouseMoves = 0;
      activityRef.current.clicks = 0;
      activityRef.current.scrolls = 0;
      activityRef.current.keyPresses = 0;
    }, 2000); // update every 2 seconds

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyPress);
      clearInterval(interval);
    };
  }, [addLog]);

  return (
    <TrustContext.Provider
      value={{
        trustScore,
        setTrustScore,
        riskReason,
        setRiskReason,
        logs,
        addLog,
        showStepUp,
        setShowStepUp,
        setStepUpCooldown,
        stepUpCooldown
      }}
    >
      {children}
    </TrustContext.Provider>
  );
};