import { useEffect, useState } from "react";

export const Timer = () => {
  const [seconds, setSeconds] = useState(90);
  const minutesTimer = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secondsTimer = String(Math.floor(seconds % 60)).padStart(2, "0");

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => Math.max(s - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="timer">
      {minutesTimer}:{secondsTimer}
    </div>
  );
};
