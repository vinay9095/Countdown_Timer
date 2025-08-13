import React, { useEffect, useState, useRef } from "react";
import "../Component/Counter.css";

const Counter = () => {
  const [time, settime] = useState(0);
  const [isActive, setisActive] = useState(false);
  const [isPause, setisPause] = useState(false);
  const intervalRef = useRef(null);

  const handleInput = (event) => {
    settime(parseInt(event.target.value, 10) * 60); // convert minutes to seconds
  };

  const formatTime = () => {
    const min = String(Math.floor(time / 60)).padStart(2, "0");
    const sec = String(time % 60).padStart(2, "0");
    return `${min} : ${sec}`;
  };

  const handleStart = () => {
    if (time > 0) {
      setisActive(true);
      setisPause(false);
    }
  };

  useEffect(() => {
    if (isActive && !isPause) {
      intervalRef.current = setInterval(() => {
        settime((prev) => {
          if (prev > 0) {
            return prev - 1;
          } else {
            clearInterval(intervalRef.current);
            setisActive(false);
            alert("Time Is Up");
            return 0;
          }
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isActive, isPause]);

  const handlePause = () => {
    setisPause(!isPause);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setisActive(false);
    setisPause(false);
    settime(0);
  };

  return (
    <>
        <div className="countdown-timer">
      <h1>Countdown Timer</h1>
      <div className="timer-display">
        <input
          type="number"
          placeholder="Enter Time (minutes)"
          onChange={handleInput}
        />
      </div>

      <div>{formatTime()}</div>

      <div className="timer-controls">
        <button onClick={handleStart} disabled={isActive && !isPause}>
          Start
        </button>
        <button onClick={handlePause} disabled={!isActive}>
          {isPause ? "Resume" : "Pause"}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
    </>
    
  );
};

export default Counter;
