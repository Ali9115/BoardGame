import { useState, useEffect } from "react";
import "./Timer.css";

const Timer = ({ status }) => {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    let interval;
    if (status === "playing") {
      interval = setInterval(() => setSeconds(s => s + 1), 1000);
    } else if (status === "idle") {
      setSeconds(0);
    }
    return () => clearInterval(interval);
  }, [status]);

  return <div className="timer">Timer: {seconds}s</div>;
};
export default Timer;