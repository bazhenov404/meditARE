import { useMeditation } from "../context/MeditationContext";

const RADIUS = 146;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function TimerRing() {
  const { timer } = useMeditation();
  const { duration, remaining, isRunning } = timer;

  const progress = duration > 0 ? (duration - remaining) / duration : 0;
  const offset = CIRCUMFERENCE * (1 - progress);

  let status = "Pronta";
  if (isRunning) status = "Sessione avviata";
  else if (remaining === 0) status = "Sessione terminata";
  else if (remaining < duration) status = "In pausa";

  return (
    <div className="timer">
      <div className={`timer__breath ${isRunning ? "is-running" : ""}`} />

      <svg className="timer__ring" viewBox="0 0 320 320" aria-hidden="true">
        <circle className="timer__track" cx="160" cy="160" r={RADIUS} />
        <circle
          className="timer__progress"
          cx="160"
          cy="160"
          r={RADIUS}
          style={{
            strokeDasharray: CIRCUMFERENCE,
            strokeDashoffset: offset,
          }}
        />
      </svg>

      <div className="timer__text">
        <span className="timer__time">{formatTime(remaining)}</span>
        <span className="timer__status">{status}</span>
      </div>

      <p className="sr-only" aria-live="polite">
        {status}
      </p>
    </div>
  );
}