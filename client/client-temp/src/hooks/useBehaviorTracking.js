import { useEffect, useState, useRef } from "react";

const useBehaviorTracking = () => {

  const [mouseMovement, setMouseMovement] = useState(0);
  const [keystrokes, setKeystrokes] = useState(0);
  const [idleTime, setIdleTime] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(0);

  const keyCount = useRef(0);
  const startTime = useRef(Date.now());
  const lastActivity = useRef(Date.now());

  useEffect(() => {

    let mouseCount = 0;

    // 🖱 Mouse tracking
    const handleMouseMove = () => {
      mouseCount++;
      setMouseMovement(mouseCount);
      lastActivity.current = Date.now();
    };

    // ⌨️ Typing tracking
    const handleKeyDown = () => {
      keyCount.current++;
      setKeystrokes(keyCount.current);
      lastActivity.current = Date.now();
    };

    // ⏱ Main interval (REAL-TIME LOGIC)
    const interval = setInterval(() => {

      const now = Date.now();

      // ✅ Idle time
      const idle = (now - lastActivity.current) / 1000;
      setIdleTime(idle);

      // ✅ Typing speed (5-second window)
      const duration = (now - startTime.current) / 1000;

      if (duration >= 5) {
        const speed = keyCount.current / duration;

        setTypingSpeed(Number(speed.toFixed(2))); // ✅ keep as NUMBER

        // 🔄 Reset for next window
        keyCount.current = 0;
        setKeystrokes(0);
        startTime.current = now;
      }

    }, 1000);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("keydown", handleKeyDown);
    };

  }, []);

  return { mouseMovement, keystrokes, idleTime, typingSpeed };
};

export default useBehaviorTracking;