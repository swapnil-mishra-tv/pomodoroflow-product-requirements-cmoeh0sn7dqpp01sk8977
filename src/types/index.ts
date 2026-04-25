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