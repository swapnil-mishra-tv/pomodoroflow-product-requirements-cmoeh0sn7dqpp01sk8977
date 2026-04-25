import { Session } from '../types';

export interface WeekRange {
  startDate: Date;
  endDate: Date;
}

export interface ProductivitySummary {
  dailySessions: number;
  dailyFocusTime: string;
  weeklySessions: number;
  weeklyFocusTime: string;
}

export function getCurrentWeekRange(): WeekRange {
  const today = new Date();
  const currentDay = today.getDay();
  
  // Calculate Monday (start of week) - Sunday is 0, Monday is 1
  const daysFromMonday = currentDay === 0 ? 6 : currentDay - 1;
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - daysFromMonday);
  startDate.setHours(0, 0, 0, 0);
  
  // Calculate Sunday (end of week)
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  endDate.setHours(23, 59, 59, 999);
  
  return { startDate, endDate };
}

export function isInCurrentWeek(date: Date): boolean {
  const { startDate, endDate } = getCurrentWeekRange();
  return date >= startDate && date <= endDate;
}

export function formatTimeDisplay(totalMinutes: number): string {
  if (totalMinutes === 0) return '0m';
  
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  if (hours === 0) {
    return `${minutes}m`;
  }
  
  if (minutes === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${minutes}m`;
}

export function calculateProductivitySummary(sessions: Session[]): ProductivitySummary {
  if (!sessions?.length) {
    return {
      dailySessions: 0,
      dailyFocusTime: '0m',
      weeklySessions: 0,
      weeklyFocusTime: '0m',
    };
  }

  const today = new Date();
  
  // Filter for today's completed work sessions
  const todayWorkSessions = sessions.filter(session => 
    session.completed &&
    session.sessionType === 'work' &&
    session.startTime.getFullYear() === today.getFullYear() &&
    session.startTime.getMonth() === today.getMonth() &&
    session.startTime.getDate() === today.getDate()
  );
  
  // Filter for this week's completed work sessions
  const weekWorkSessions = sessions.filter(session => 
    session.completed &&
    session.sessionType === 'work' &&
    isInCurrentWeek(session.startTime)
  );
  
  // Calculate total focus time in minutes
  const dailyFocusMinutes = todayWorkSessions.reduce((total, session) => 
    total + Math.floor(session.duration / 60), 0
  );
  
  const weeklyFocusMinutes = weekWorkSessions.reduce((total, session) => 
    total + Math.floor(session.duration / 60), 0
  );
  
  return {
    dailySessions: todayWorkSessions.length,
    dailyFocusTime: formatTimeDisplay(dailyFocusMinutes),
    weeklySessions: weekWorkSessions.length,
    weeklyFocusTime: formatTimeDisplay(weeklyFocusMinutes),
  };
}