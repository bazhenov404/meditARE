import { useState } from "react";
import { useMeditation } from "../context/MeditationContext";

const PRESETS = [5, 10, 15, 20];

export default function PresetPicker() {
  const { timer } = useMeditation();
  const [custom, setCustom] = useState("");
  const [error, setError] = useState("");

  const currentMinutes = timer.duration / 60;

  function handleSubmit(event) {
    event.preventDefault();
    const minutes = Number(custom);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
      setError("Inserisci un numero intero da 1 a 180.");
      return;
    }

    setError("");
    timer.changeDuration(minutes * 60);
    setCustom("");
  }

  return (
    <div className="settings__group">
      <h2 className="settings__title">Durata</h2>

      <div className="chips">
        {PRESETS.map((minutes) => (
          <button
            key={minutes}
            type="button"
            className="chip"
            aria-pressed={currentMinutes === minutes}
            onClick={() => timer.changeDuration(minutes * 60)}
          >
            {minutes} min
          </button>
        ))}
      </div>

      <form className="custom" onSubmit={handleSubmit}>
        <label htmlFor="custom-minutes">Personalizzata</label>
        <input
          id="custom-minutes"
          type="number"
          inputMode="numeric"
          min="1"
          max="180"
          placeholder="min"
          value={custom}
          onChange={(event) => setCustom(event.target.value)}
          aria-describedby={error ? "custom-error" : undefined}
        />
        <button type="submit" className="btn btn--outline">
          Imposta
        </button>
      </form>

      {error && (
        <p id="custom-error" className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}