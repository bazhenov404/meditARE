import { useMeditation } from "../context/MeditationContext";

export default function Meditate() {
  const { timer } = useMeditation();

  return (
    <main className="page">
      <h1>Medita</h1>
      <p>Secondi rimasti: {timer.remaining}</p>
      <p>In esecuzione: {String(timer.isRunning)}</p>
      <button onClick={timer.start}>Avvia</button>
      <button onClick={timer.pause}>Pausa</button>
      <button onClick={timer.reset}>Reset</button>
      <button onClick={() => timer.changeDuration(5)}>Prova 5 secondi</button>
    </main>
  );
}