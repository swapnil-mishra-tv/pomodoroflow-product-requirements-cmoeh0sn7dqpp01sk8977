export type StorageKey = string;

export interface StorageRecord<T> {
  value: T;
  savedAt: string;
}

export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  sessionType: SessionType;
  totalDuration: number;
  isAutoStarting: boolean;
}

export type SessionType = 'work' | 'shortBreak' | 'longBreak';

export interface TimerControls {
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  skipBreak: () => void;
}

export interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
}

export interface Session {
  id: string;
  taskName: string;
  sessionType: SessionType;
  startTime: Date;
  endTime: Date;
  duration: number;
  completed: boolean;
}

export interface SessionHistoryState {
  sessions: Session[];
  isLoading: boolean;
}

export interface SessionHistoryActions {
  logSession: (taskName: string, sessionType: SessionType, startTime: Date, endTime: Date, duration: number, completed: boolean) => void;
  getSessions: () => Session[];
  clearHistory: () => void;
}

export interface TimerSettings {
  workDuration: number;
  breakDuration: number;
}

export interface UseTimerOptions {
  taskName?: string;
  onSessionComplete?: (taskName: string) => void;
  workDuration?: number;
  breakDuration?: number;
}