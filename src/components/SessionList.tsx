import { SessionGroup } from '../utils/dateFormat';
import { SessionItem } from './SessionItem';
import { formatSessionDate, isToday } from '../utils/dateFormat';

interface Props {
  groups: SessionGroup[];
}

export function SessionList({ groups }: Props): JSX.Element {
  if (!groups?.length) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">No sessions yet</h3>
        <p className="text-gray-600">
          Start your first Pomodoro session to see your productivity history here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groups.map((group) => {
        const groupDate = new Date(group.date);
        const dateLabel = group.isToday ? 'Today' : formatSessionDate(groupDate);
        
        return (
          <div key={group.date} className="space-y-3">
            <h3 className="font-semibold text-gray-800 text-lg sticky top-0 bg-gradient-to-r from-rose-50 via-orange-50 to-amber-50 py-2 -mx-6 px-6 z-10">
              {dateLabel}
            </h3>
            <div className="space-y-2">
              {group.sessions.map((session) => (
                <SessionItem key={session.id} session={session} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}