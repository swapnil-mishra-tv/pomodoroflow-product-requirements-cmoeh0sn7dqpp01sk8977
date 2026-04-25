import { TimerState } from '../types';
import type { TimerControls } from '../types';

interface Props {
  timerState: TimerState;
  controls: TimerControls;
}

export function TimerControls({ timerState, controls }: Props): JSX.Element {
  const { isRunning, isPaused, timeRemaining } = timerState;
  const { start, pause, resume, reset } = controls;

  const handleMainAction = (): void => {
    if (!isRunning && !isPaused) {
      start();
    } else if (isRunning && !isPaused) {
      pause();
    } else if (isPaused) {
      resume();
    }
  };

  const getMainButtonText = (): string => {
    if (!isRunning && !isPaused) return 'Start Timer';
    if (isRunning && !isPaused) return 'Pause';
    if (isPaused) return 'Resume';
    return 'Start Timer';
  };

  const getMainButtonStyle = (): string => {
    const baseStyle = "w-full py-4 px-6 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200";
    
    if (isRunning && !isPaused) {
      return `${baseStyle} bg-gradient-to-r from-amber-500 to-orange-500 text-white`;
    }
    
    if (isPaused) {
      return `${baseStyle} bg-gradient-to-r from-green-500 to-emerald-500 text-white`;
    }
    
    return `${baseStyle} bg-gradient-to-r from-rose-500 to-orange-500 text-white`;
  };

  const isResetDisabled = !isRunning && !isPaused && timeRemaining === timerState.totalDuration;

  return (
    <div className="space-y-3">
      <button
        onClick={handleMainAction}
        className={getMainButtonStyle()}
        aria-label={getMainButtonText()}
      >
        {getMainButtonText()}
      </button>
      
      <div className="flex gap-3">
        <button
          onClick={pause}
          disabled={!isRunning || isPaused}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
            !isRunning || isPaused
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label="Pause timer"
        >
          Pause
        </button>
        <button
          onClick={reset}
          disabled={isResetDisabled}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
            isResetDisabled
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label="Reset timer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}