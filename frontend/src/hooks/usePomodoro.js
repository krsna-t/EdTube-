import { useState, useEffect, useRef } from 'react';

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export function usePomodoro() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(intervalRef.current);
      // Try to play a beep sound
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
      } catch (_) {}

      if (isBreak) {
        setTimeLeft(FOCUS_TIME);
        setIsBreak(false);
      } else {
        setTimeLeft(BREAK_TIME);
        setIsBreak(true);
        setSessions(s => s + 1);
      }
      setIsRunning(false);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, isBreak]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setTimeLeft(FOCUS_TIME);
    setIsBreak(false);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const progress = isBreak
    ? 1 - timeLeft / BREAK_TIME
    : 1 - timeLeft / FOCUS_TIME;

  return {
    timeLeft,
    isRunning,
    isBreak,
    sessions,
    progress,
    formatted: formatTime(timeLeft),
    start,
    pause,
    reset,
  };
}
