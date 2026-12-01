
import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer(initialSeconds = 600, onComplete) {
  const [duration, setDuration] = useState(initialSeconds);
  const [remaining, setRemaining] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  const endTimeRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    if (!isRunning) return;

    endTimeRef.current = Date.now() + remaining * 1000;

    const id = setInterval(() => {
      const left = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000)
      );

      setRemaining(left);

      if (left === 0) {
        clearInterval(id);
        setIsRunning(false);
        onCompleteRef.current?.();
      }
    }, 250);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const start = useCallback(() => {
    if (remaining > 0) setIsRunning(true);
  }, [remaining]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setRemaining(duration);
  }, [duration]);

  const changeDuration = useCallback((seconds) => {
    setIsRunning(false);
    setDuration(seconds);
    setRemaining(seconds);
  }, []);

  return {
    duration,
    remaining,
    isRunning,
    isFinished: remaining === 0,
    start,
    pause,
    reset,
    changeDuration,
  };
}
