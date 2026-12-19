import TimerRing from "../components/TimerRing";
import { useMeditation } from "../context/MeditationContext";

export default function Meditate() {
  const { timer, startSession } = useMeditation();
  const { isRunning, remaining, duration } = timer;

  const isFinished = remaining === 0;
  const isPaused = !isRunning && !isFinished && remaining < duration;

  let label = "Avvia";
  let action = startSession;

  if (isRunning) {
    label = "Pausa";
    action = timer.pause;
  } else if (isFinished) {
    label = "Ricomincia";
    action = timer.reset;
  } else if (isPaused) {
    label = "Riprendi";
  }

  return (
    <main className="page">
      <h1 className="sr-only">Medita</h1>

      <TimerRing />

      <div className="controls">
        <button className="btn btn--primary" onClick={action}>
          {label}
        </button>
        <button className="btn btn--outline" onClick={timer.reset}>
          Reset
        </button>
      </div>

      <button className="btn btn--outline" onClick={() => timer.changeDuration(5)}>
        Prova 5 secondi
      </button>
    </main>
  );
}