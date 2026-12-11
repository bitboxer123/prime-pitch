'use client';

import { useEffect, useState } from 'react';

/** Обратный отсчёт в секундах: например, до повторной отправки письма */
export function useCooldown() {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  return { secondsLeft, start: (seconds: number) => setSecondsLeft(seconds), active: secondsLeft > 0 };
}
