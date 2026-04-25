import { TimerState } from '../types';
import type { TimerControls } from '../types';

interface Props {
  timerState: TimerState;
  controls: TimerControls;
}

export function TimerControls({ timerState, controls }: Props): JSX.Element {
  const { isRunning, isPaused, timeRemaining, sessionType, isAutoStarting } = timerState;
  const { start, pause, resume, reset, skipBreak } = controls;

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
    if (isAutoStarting) return 'Starting...';
    if (!isRunning && !isPaused) return 'Start Timer';
    if (isRunning && !isPaused) return 'Pause';
    if (isPaused) return 'Resume';
    return 'Start Timer';
  };

  const getMainButtonStyle = (): string => {
    const baseStyle = "w-full py-4 px-6 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200";
    
    if (isAutoStarting) {
      return `${baseStyle} bg-gradient-to-r from-green-500 to-emerald-500 text-white cursor-not-allowed`;
    }
    
    if (isRunning && !isPaused) {
      return `${baseStyle} bg-gradient-to-r from-amber-500 to-orange-500 text-white`;
    }
    
    if (isPaused) {
      return `${baseStyle} bg-gradient-to-r from-green-500 to-emerald-500 text-white`;
    }
    
    if (sessionType === 'shortBreak' || sessionType === 'longBreak') {
      return `${baseStyle} bg-gradient-to-r from-emerald-500 to-green-500 text-white`;
    }
    
    return `${baseStyle} bg-gradient-to-r from-rose-500 to-orange-500 text-white`;
  };

  const isResetDisabled = !isRunning && !isPaused && timeRemaining === timerState.totalDuration;
  const isBreakSession = sessionType === 'shortBreak' || sessionType === 'longBreak';

  return (
    <div className="space-y-3">
      <button
        onClick={handleMainAction}
        disabled={isAutoStarting}
        className={getMainButtonStyle()}
        aria-label={getMainButtonText()}
      >
        {getMainButtonText()}
      </button>
      
      <div className="flex gap-3">
        <button
          onClick={pause}
          disabled={!isRunning || isPaused || isAutoStarting}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
            !isRunning || isPaused || isAutoStarting
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label="Pause timer"
        >
          Pause
        </button>
        <button
          onClick={reset}
          disabled={isResetDisabled || isAutoStarting}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
            isResetDisabled || isAutoStarting
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label="Reset timer"
        >
          Reset
        </button>
      </div>
      
      {/* Skip Break button - only show during break sessions */}
      {isBreakSession && (
        <button
          onClick={skipBreak}
          className="w-full py-3 px-4 rounded-xl font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
          aria-label="Skip break and start next work session"
        >
          Skip Break
        </button>
      )}
    </div>
  );
}