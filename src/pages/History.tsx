import { useSessionHistory } from '../hooks/useSessionHistory';
import { SessionList } from '../components/SessionList';
import { groupSessionsByDate } from '../utils/dateFormat';

export function History(): JSX.Element {
  const { state, summary } = useSessionHistory();
  const { sessions, isLoading } = state;

  const sessionGroups = groupSessionsByDate(sessions);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Session History</h2>
          <p className="text-gray-600">Track your productivity journey</p>
        </div>
        
        <div className="bg-gradient-to-r from-rose-100 to-orange-100 rounded-2xl p-6 shadow-lg">
          <div className="animate-pulse">
            <div className="h-4 bg-white/50 rounded mb-4 w-32"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/80 rounded-xl p-4">
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded"></div>
              </div>
              <div className="bg-white/80 rounded-xl p-4">
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center py-8">
          <div className="text-gray-600">Loading your session history...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Session History</h2>
        <p className="text-gray-600">Track your productivity journey</p>
        {summary.totalSessions > 0 && (
          <p className="text-sm text-gray-500 mt-1">
            {summary.totalSessions} session{summary.totalSessions !== 1 ? 's' : ''} completed
          </p>
        )}
      </div>
      
      <div className="bg-gradient-to-r from-rose-100 to-orange-100 rounded-2xl p-6 shadow-lg">
        <h3 className="font-semibold text-gray-800 mb-4">Today's Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-rose-600">
              {summary.todayFocusCount}
            </div>
            <div className="text-sm text-gray-600">Focus Sessions</div>
          </div>
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {summary.todayFocusMinutes}
            </div>
            <div className="text-sm text-gray-600">Minutes Focused</div>
          </div>
        </div>
      </div>
      
      <SessionList groups={sessionGroups} />
    </div>
  );
}