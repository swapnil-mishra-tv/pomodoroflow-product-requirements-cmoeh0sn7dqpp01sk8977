import { formatTime, getProgressPercentage } from '../utils/timeFormat';
import { TimerState } from '../types';

interface Props {
  timerState: TimerState;
}

export function TimerDisplay({ timerState }: Props): JSX.Element {
  const { timeRemaining, totalDuration, sessionType, isRunning, isAutoStarting } = timerState;
  const progressPercentage = getProgressPercentage(timeRemaining, totalDuration);
  const circumference = 2 * Math.PI * 88; // radius of 88px
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  const getSessionLabel = (): string => {
    switch (sessionType) {
      case 'work':
        return 'Work Session';
      case 'shortBreak':
        return 'Break Time';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Focus Session';
    }
  };

  const getProgressColor = (): string => {
    if (timeRemaining === 0) return '#ef4444'; // red-500
    if (timeRemaining <= 60) return '#f59e0b'; // amber-500
    if (sessionType === 'shortBreak' || sessionType === 'longBreak') return '#10b981'; // emerald-500
    return '#ec4899'; // pink-500
  };

  const getBackgroundGradient = (): string => {
    if (sessionType === 'shortBreak' || sessionType === 'longBreak') {
      return 'from-emerald-500/20 to-green-500/20';
    }
    return 'from-rose-500/20 to-orange-500/20';
  };

  return (
    <div className="relative w-48 h-48 mx-auto">
      {/* Background circle */}
      <div className="absolute inset-0 bg-white rounded-full shadow-inner flex items-center justify-center">
        {/* SVG Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full transform -rotate-90"
          viewBox="0 0 200 200"
        >
          {/* Background ring */}
          <circle
            cx="100"
            cy="100"
            r="88"
            stroke="#f3f4f6"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress ring */}
          <circle
            cx="100"
            cy="100"
            r="88"
            stroke={getProgressColor()}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: isRunning ? 'drop-shadow(0 0 8px currentColor)' : 'none',
            }}
          />
        </svg>

        {/* Timer content */}
        <div className="relative z-10 text-center">
          <div className="text-4xl font-bold text-gray-800 mb-1">
            {formatTime(timeRemaining)}
          </div>
          <div className="text-sm font-medium text-gray-600">
            {getSessionLabel()}
          </div>
          {timeRemaining === 0 && (
            <div className="text-xs text-red-500 font-semibold mt-1 animate-pulse">
              Complete!
            </div>
          )}
          {isAutoStarting && (
            <div className="text-xs text-green-600 font-semibold mt-1 animate-pulse">
              Auto-starting...
            </div>
          )}
        </div>

        {/* Pulsing animation when running or auto-starting */}
        {(isRunning || isAutoStarting) && (
          <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getBackgroundGradient()} animate-pulse`} />
        )}
      </div>
    </div>
  );
}