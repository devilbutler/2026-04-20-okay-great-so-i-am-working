import {
  startTransition,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

import { clamp } from "../lib/format";

interface UseRangedPlaybackOptions {
  min: number;
  max: number;
  step: number;
  value: number;
  durationMs: number;
  onValueChange: (value: number) => void;
}

interface UseRangedPlaybackResult {
  isPlaying: boolean;
  play: () => void;
  pause: () => void;
  replay: () => void;
  reset: () => void;
  stop: () => void;
}

function snapToStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

export function useRangedPlayback({
  min,
  max,
  step,
  value,
  durationMs,
  onValueChange,
}: UseRangedPlaybackOptions): UseRangedPlaybackResult {
  const [isPlaying, setIsPlaying] = useState(false);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const startValueRef = useRef(value);
  const onValueChangeEvent = useEffectEvent(onValueChange);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    startTimeRef.current = null;
    startValueRef.current = value;

    const tick = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = clamp(elapsed / durationMs, 0, 1);
      const rawValue = startValueRef.current + (max - startValueRef.current) * progress;
      const nextValue = clamp(snapToStep(rawValue, step), min, max);

      startTransition(() => {
        onValueChangeEvent(nextValue);
      });

      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        setIsPlaying(false);
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [durationMs, isPlaying, max, min, onValueChangeEvent, step, value]);

  return {
    isPlaying,
    play: () => setIsPlaying(true),
    pause: () => setIsPlaying(false),
    replay: () => {
      setIsPlaying(false);
      startTransition(() => {
        onValueChangeEvent(min);
      });
      window.setTimeout(() => {
        setIsPlaying(true);
      }, 0);
    },
    reset: () => {
      setIsPlaying(false);
      startTransition(() => {
        onValueChangeEvent(min);
      });
    },
    stop: () => setIsPlaying(false),
  };
}
