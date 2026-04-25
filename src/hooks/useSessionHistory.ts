import { useState, useCallback } from 'react';
import { Session, SessionHistoryState, SessionHistoryActions } from '../types';
import { getList, setItem } from '../services/localStorage';

const SESSIONS_STORAGE_KEY = 'pomodoro-sessions';

interface UseSessionHistoryReturn {
  state: SessionHistoryState;
  actions: SessionHistoryActions;
}

export function useSessionHistory(): UseSessionHistoryReturn {
  const [state, setState] = useState<SessionHistoryState>({
    sessions: [],
    isLoading: false,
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
      
      setState(prev => ({
        ...prev,
        sessions: updatedSessions.map((session) => ({
          ...session,
          startTime: new Date(session.startTime),
          endTime: new Date(session.endTime),
        })),
      }));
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
    } catch (error) {
      console.error('Failed to clear session history:', error);
    }
  }, []);

  const actions: SessionHistoryActions = {
    logSession,
    getSessions,
    clearHistory,
  };

  return {
    state,
    actions,
  };
}