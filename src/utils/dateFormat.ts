import { Session } from '../types';

export interface SessionGroup {
  date: string;
  sessions: Session[];
  isToday: boolean;
}

export interface SessionSummary {
  totalSessions: number;
  todayFocusCount: number;
  todayFocusMinutes: number;
}

export function formatSessionTime(date: Date): string {
  return date.toLocaleTimeString(undefined, { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

export function formatSessionDate(date: Date): string {
  return date.toLocaleDateString(undefined, { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  if (minutes === 0) {
    return `${remainingSeconds}s`;
  }
  
  if (remainingSeconds === 0) {
    return `${minutes}m`;
  }
  
  return `${minutes}m ${remainingSeconds}s`;
}

export function isToday(date: Date): boolean {
  const today = new Date();
  return date.getFullYear() === today.getFullYear() &&
         date.getMonth() === today.getMonth() &&
         date.getDate() === today.getDate();
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
}

export function groupSessionsByDate(sessions: Session[]): SessionGroup[] {
  if (!sessions?.length) return [];

  // Sort sessions by start time (newest first)
  const sortedSessions = [...sessions].sort((a, b) => 
    b.startTime.getTime() - a.startTime.getTime()
  );

  const groups: SessionGroup[] = [];
  
  for (const session of sortedSessions) {
    const sessionDate = session.startTime;
    const existingGroup = groups.find(group => 
      isSameDay(new Date(group.date), sessionDate)
    );

    if (existingGroup) {
      existingGroup.sessions.push(session);
    } else {
      groups.push({
        date: sessionDate.toISOString(),
        sessions: [session],
        isToday: isToday(sessionDate),
      });
    }
  }

  return groups;
}

export function calculateSessionSummary(sessions: Session[]): SessionSummary {
  if (!sessions?.length) {
    return {
      totalSessions: 0,
      todayFocusCount: 0,
      todayFocusMinutes: 0,
    };
  }

  const today = new Date();
  const todaySessions = sessions.filter(session => 
    isToday(session.startTime) && session.completed
  );
  
  const todayFocusSessions = todaySessions.filter(session => 
    session.sessionType === 'work'
  );

  const todayFocusMinutes = todayFocusSessions.reduce((total, session) => 
    total + Math.floor(session.duration / 60), 0
  );

  return {
    totalSessions: sessions.filter(session => session.completed).length,
    todayFocusCount: todayFocusSessions.length,
    todayFocusMinutes,
  };
}