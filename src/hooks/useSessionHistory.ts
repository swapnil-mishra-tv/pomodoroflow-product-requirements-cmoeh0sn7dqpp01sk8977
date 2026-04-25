import { useState, useCallback, useEffect } from 'react';
import { Session, SessionHistoryState, SessionHistoryActions } from '../types';
import { getList, setItem } from '../services/localStorage';
import { calculateSessionSummary, type SessionSummary } from '../utils/dateFormat';

const SESSIONS_STORAGE_KEY = 'pomodoro-sessions';

interface UseSessionHistoryReturn {
  state: SessionHistoryState;
  actions: SessionHistoryActions;
  summary: SessionSummary;
}

export function useSessionHistory(): UseSessionHistoryReturn {
  const [state, setState] = useState<SessionHistoryState>({
    sessions: [],
    isLoading: false,
  });

  const [summary, setSummary] = useState<SessionSummary>({
    totalSessions: 0,
    todayFocusCount: 0,
    todayFocusMinutes: 0,
    weeklyFocusCount: 0,
    weeklyFocusMinutes: 0,
  });

  const loadSessions = useCallback((): Session[] => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));
      const rawSessions = getList<Session>(SESSIONS_STORAGE_KEY);
      
      // Convert date strings back to Date objects
      const sessions = rawSessions.map((session) => ({
        ...session,
        startTime: new Date(session.startTime),
        endTime: new Date(session.endTime),
      }));
      
      setState(prev => ({ ...prev, sessions, isLoading: false }));
      setSummary(calculateSessionSummary(sessions));
      return sessions;
    } catch (error) {
      console.error('Failed to load sessions:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      return [];
    }
  }, []);

  const logSession = useCallback((
    taskName: string,
    sessionType: 'work' | 'shortBreak' | 'longBreak',
    startTime: Date,
    endTime: Date,
    duration: number,
    completed: boolean
  ): void => {
    try {
      const newSession: Session = {
        id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        taskName: taskName.trim() || 'Untitled Task',
        sessionType,
        startTime,
        endTime,
        duration,
        completed,
      };

      const currentSessions = getList<Session>(SESSIONS_STORAGE_KEY);
      const updatedSessions = [...currentSessions, newSession];
      
      setItem(SESSIONS_STORAGE_KEY, updatedSessions);
      
      const sessionsWithDates = updatedSessions.map((session) => ({
        ...session,
        startTime: new Date(session.startTime),
        endTime: new Date(session.endTime),
      }));
      
      setState(prev => ({
        ...prev,
        sessions: sessionsWithDates,
      }));
      
      setSummary(calculateSessionSummary(sessionsWithDates));
    } catch (error) {
      console.error('Failed to log session:', error);
    }
  }, []);

  const getSessions = useCallback((): Session[] => {
    return loadSessions();
  }, [loadSessions]);

  const clearHistory = useCallback((): void => {
    try {
      setItem(SESSIONS_STORAGE_KEY, []);
      setState(prev => ({ ...prev, sessions: [] }));
      setSummary({
        totalSessions: 0,
        todayFocusCount: 0,
        todayFocusMinutes: 0,
        weeklyFocusCount: 0,
        weeklyFocusMinutes: 0,
      });
    } catch (error) {
      console.error('Failed to clear session history:', error);
    }
  }, []);

  // Load sessions on mount
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const actions: SessionHistoryActions = {
    logSession,
    getSessions,
    clearHistory,
  };

  return {
    state,
    actions,
    summary,
  };
}