
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { useTimer } from "../hooks/useTimer";

const MeditationContext = createContext(null);

export function MeditationProvider({ children }) {
  const base = import.meta.env.BASE_URL;

  const bellRef = useRef(null);
  const ambientRef = useRef(null);

  // Preparazione degli elementi audio
  useEffect(() => {
    bellRef.current = new Audio(`${base}sounds/bell.mp3`);

    ambientRef.current = new Audio();
    ambientRef.current.loop = true;

    return () => {
      ambientRef.current.pause();
    };
  }, [base]);

  // Timer e campana finale
  const timer = useTimer(600, () => {
    ambientRef.current?.pause();

    if (bellRef.current) {
      bellRef.current.currentTime = 0;
      bellRef.current.play().catch(() => {});
    }
  });

  const [sound, setSound] = useState("none");
  const [volume, setVolume] = useState(0.5);

  // Gestione del volume
  useEffect(() => {
    if (ambientRef.current) {
      ambientRef.current.volume = volume;
    }
  }, [volume]);

  // Gestione della riproduzione dei suoni
  useEffect(() => {
    const audio = ambientRef.current;

    if (!audio) return;

    if (sound === "none" || !timer.isRunning) {
      audio.pause();
      return;
    }

    if (!audio.src.endsWith(`${sound}.mp3`)) {
      audio.src = `${base}sounds/${sound}.mp3`;
    }

    audio.play().catch(() => {});
  }, [sound, timer.isRunning, base]);

  return (
    <MeditationContext.Provider
      value={{ timer, sound, setSound, volume, setVolume }}
    >
      {children}
    </MeditationContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMeditation = () => useContext(MeditationContext);
