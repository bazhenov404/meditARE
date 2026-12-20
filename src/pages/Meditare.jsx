import TimerRing from "../components/TimerRing";
import PresetPicker from "../components/PresetPicker";
import SoundPicker from "../components/SoundPicker";
import VolumeSlider from "../components/VolumeSlider";
import { useMeditation } from "../context/MeditationContext";

export default function Meditare() {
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
    <main className="page meditate">
      <h1 className="sr-only">Medita</h1>

      <section className="meditate__timer" aria-label="Timer">
        <TimerRing />
        <div className="controls">
          <button className="btn btn--primary" onClick={action}>
            {label}
          </button>
          <button className="btn btn--outline" onClick={timer.reset}>
            Reset
          </button>
        </div>
      </section>

      <section className="settings" aria-label="Impostazioni">
        <PresetPicker />
        <SoundPicker />
        <VolumeSlider />
      </section>
    </main>
  );
}