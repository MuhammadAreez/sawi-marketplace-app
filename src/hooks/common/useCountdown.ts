import { useCallback, useEffect, useState } from 'react';

export function useCountdown(durationSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const restart = useCallback(
    () => setSecondsLeft(durationSeconds),
    [durationSeconds],
  );

  return { secondsLeft, isRunning: secondsLeft > 0, restart };
}
