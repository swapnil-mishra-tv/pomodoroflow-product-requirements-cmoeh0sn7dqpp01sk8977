export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function parseTimeString(timeString: string): number {
  const [minutes, seconds] = timeString.split(':').map(Number);
  return (minutes * 60) + (seconds || 0);
}

export function getProgressPercentage(timeRemaining: number, totalDuration: number): number {
  if (totalDuration === 0) return 0;
  const elapsed = totalDuration - timeRemaining;
  return Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
}