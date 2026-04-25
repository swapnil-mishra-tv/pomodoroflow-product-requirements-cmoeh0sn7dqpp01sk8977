import { calculateProductivitySummary } from '../utils/dateHelpers';
import { Session } from '../types';

interface Props {
  sessions: Session[];
}

export function ProductivitySummary({ sessions }: Props): JSX.Element {
  const summary = calculateProductivitySummary(sessions);

  return (
    <div className="bg-gradient-to-r from-rose-100 to-orange-100 rounded-2xl p-6 shadow-lg">
      <h3 className="font-semibold text-gray-800 mb-4">Productivity Summary</h3>
      
      <div className="space-y-4">
        {/* Daily Summary */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Today</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/80 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-rose-600">
                {summary.dailySessions}
              </div>
              <div className="text-xs text-gray-600">
                Session{summary.dailySessions !== 1 ? 's' : ''}
              </div>
            </div>
            <div className="bg-white/80 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-orange-600">
                {summary.dailyFocusTime}
              </div>
              <div className="text-xs text-gray-600">Focus Time</div>
            </div>
          </div>
        </div>

        {/* Weekly Summary */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">This Week</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/80 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-purple-600">
                {summary.weeklySessions}
              </div>
              <div className="text-xs text-gray-600">
                Session{summary.weeklySessions !== 1 ? 's' : ''}
              </div>
            </div>
            <div className="bg-white/80 rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-blue-600">
                {summary.weeklyFocusTime}
              </div>
              <div className="text-xs text-gray-600">Focus Time</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}