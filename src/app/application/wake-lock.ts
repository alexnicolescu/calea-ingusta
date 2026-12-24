/** Keeps the screen on, because a sleeping host phone would stop the game for everybody. */
export function keepScreenOn(): () => void {
  let lock: WakeLockSentinel | null = null;
  const request = async () => {
    if (document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return;
    // Refused, for example, when the battery is low. The game works without it.
    lock = await navigator.wakeLock.request('screen').catch(() => null);
  };
  document.addEventListener('visibilitychange', request);
  void request();
  return () => {
    document.removeEventListener('visibilitychange', request);
    void lock?.release();
  };
}
