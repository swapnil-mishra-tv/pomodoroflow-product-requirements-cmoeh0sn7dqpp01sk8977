import { Session } from '../types';
import { formatSessionTime, formatDuration } from '../utils/dateFormat';

interface Props {
  session: Session;
}

export function SessionItem({ session }: Props): JSX.Element {
  const getSessionTypeColor = (): string => {
    switch (session.sessionType) {
      case 'work':
        return 'bg-rose-500';
      case 'shortBreak':
      case 'longBreak':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getSessionTypeLabel = (): string => {
    switch (session.sessionType) {
      case 'work':
        return 'Focus';
      case 'shortBreak':
        return 'Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Session';
    }
  };

  const getTaskDisplayName = (): string => {
    if (session.sessionType !== 'work') {
      return getSessionTypeLabel();
    }
    return session.taskName || 'Untitled Task';
  };

  return (
    <div className="bg-white/60 rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <div className={`w-3 h-3 rounded-full flex-shrink-0 ${getSessionTypeColor()}`} />
          <div className="min-w-0 flex-1">
            <div className="font-medium text-gray-800 truncate">
              {getTaskDisplayName()}
            </div>
            <div className="text-sm text-gray-600">
              {formatSessionTime(session.startTime)}
              {!session.completed && (
                <span className="ml-2 text-amber-600 font-medium">
                  (Incomplete)
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <div className="font-semibold text-gray-800">
            {formatDuration(session.duration)}
          </div>
          <div className="text-xs text-gray-500 capitalize">
            {getSessionTypeLabel()}
          </div>
        </div>
      </div>
    </div>
  );
}