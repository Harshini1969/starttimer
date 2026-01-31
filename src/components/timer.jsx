import { useState, useRef } from "react";
import "./timer.css";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  function startTimer() {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 10);
  }

  function stopTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function resetTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setSeconds(0);
  }

  function formatTime(totalSeconds) {
    const minutes = Math.trunc(totalSeconds / 60);
    const secs = totalSeconds % 60;

    return (
      ("0" + minutes).slice(-2) + ":" +
      ("0" + secs).slice(-2)
    );
  }

  return (
    <div className="timer-app">
      <h1> Timer</h1>

      <div className="time-display">
        {formatTime(seconds)}
      </div>

      <div className="btns">
        <button className="start" onClick={startTimer}>Start</button>
        <button className="stop" onClick={stopTimer}>Stop</button>
        <button className="reset" onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}

export default Timer;
