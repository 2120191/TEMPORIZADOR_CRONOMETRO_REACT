import { useState, useRef } from "react";
import "./App.css";

export default function App() {
// CRONÓMETRO -----------------------------
const [time, setTime] = useState(0);
const cronometroRef = useRef(null);
const [running, setRunning] = useState(false);

const startCronometro = () => {
if (running) return;
setRunning(true);
cronometroRef.current = setInterval(() => {
setTime((t) => t + 10);
}, 10);
};

const stopCronometro = () => {
setRunning(false);
clearInterval(cronometroRef.current);
};

const resetCronometro = () => {
stopCronometro();
setTime(0);
};

const formatTime = (t) => {
const ms = ("0" + ((t / 10) % 100)).slice(-2);
const s = ("0" + Math.floor((t / 1000) % 60)).slice(-2);
const m = ("0" + Math.floor((t / 60000) % 60)).slice(-2);
return `${m}:${s}:${ms}`;
};

// TEMPORIZADOR -----------------------------
const [timerInput, setTimerInput] = useState(60);
const [timer, setTimer] = useState(60);
const timerRef = useRef(null);
const [timerRunning, setTimerRunning] = useState(false);

const startTimer = () => {
if (timerRunning || timer <= 0) return;
setTimerRunning(true);
timerRef.current = setInterval(() => {
setTimer((t) => {
if (t <= 1) {
clearInterval(timerRef.current);
setTimerRunning(false);
return 0;
}
return t - 1;
});
}, 1000);
};

const stopTimer = () => {
setTimerRunning(false);
clearInterval(timerRef.current);
};

const resetTimer = () => {
stopTimer();
setTimer(timerInput);
};

return ( <div className="calculator"> <h2 className="title">⏱ Cronómetro & Temporizador</h2>

```
  {/* --------- CRONÓMETRO --------- */}
  <div className="display">
    <h3>Cronómetro</h3>
    <div className="time">{formatTime(time)}</div>

    <div className="buttons">
      <button onClick={startCronometro}>Start</button>
      <button onClick={stopCronometro}>Stop</button>
      <button onClick={resetCronometro}>Reset</button>
    </div>
  </div>

  {/* --------- TEMPORIZADOR --------- */}
  <div className="display">
    <h3>Temporizador</h3>

    <input
      type="number"
      min="1"
      value={timerInput}
      onChange={(e) => {
        setTimerInput(Number(e.target.value));
        setTimer(Number(e.target.value));
      }}
    />

    <div className="time">{timer}s</div>

    <div className="buttons">
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  </div>
</div>

);
}
