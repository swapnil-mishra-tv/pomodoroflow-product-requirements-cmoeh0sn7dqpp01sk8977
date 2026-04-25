import { useState, useEffect, useCallback, useRef } from 'react';
import { TimerState, TimerControls, SessionType } from '../types';
import { showTimerCompleteNotification, requestNotificationPermission } from '../utils/notifications';
import { useSessionHistory } from './useSessionHistory';

const WORK_DURATION = 25 * 60; // 25 minutes in seconds
const SHORT_BREAK_DURATION = 5 * 60; // 5 minutes in seconds
const AUTO_START_DELAY = 3000; // 3 seconds delay for auto-start

interface UseTimerReturn {
  timerState: TimerState;
  controls: TimerControls;
  onSessionComplete?: (taskName: string) => void;
}

interface UseTimerOptions {
  taskName?: string;
  onSessionComplete?: (taskName: string) => void;
}

export function useTimer(options: UseTimerOptions = {}): UseTimerReturn {
  const { taskName = '', onSessionComplete } = options;
  const { actions: sessionActions } = useSessionHistory();
  
  const [timerState, setTimerState] = useState<TimerState>({
    timeRemaining: WORK_DURATION,
    isRunning: false,
    isPaused: false,
    sessionType: 'work',
    totalDuration: WORK_DURATION,
    isAutoStarting: false,
  });

  const intervalRef = useRef<number | null>(null);
  const autoStartTimeoutRef = useRef<number | null>(null);
  const hasRequestedPermission = useRef(false);
  const sessionStartTimeRef = useRef<Date | null>(null);

  // Request notification permission on first interaction
  const requestPermissionOnce = useCallback(async (): Promise<void> => {
    if (!hasRequestedPermission.current) {
      hasRequestedPermission.current = true;
      await requestNotificationPermission();
    }
  }, []);

  // Auto-start break timer after work session completes
  const startAutoBreakTimer = useCallback((): void => {
    setTimerState(prev => ({
      ...prev,
      sessionType: 'shortBreak',
      timeRemaining: SHORT_BREAK_DURATION,
      totalDuration: SHORT_BREAK_DURATION,
      isAutoStarting: true,
      isRunning: false,
      isPaused: false,
    }));

    // Auto-start the break timer after a delay
    autoStartTimeoutRef.current = window.setTimeout(() => {
      setTimerState(prev => ({
        ...prev,
        isRunning: true,
        isAutoStarting: false,
      }));
    }, AUTO_START_DELAY);
  }, []);

  // Return to work session after break completes
  const returnToWorkSession = useCallback((): void => {
    setTimerState(prev => ({
      ...prev,
      sessionType: 'work',
      timeRemaining: WORK_DURATION,
      totalDuration: WORK_DURATION,
      isRunning: false,
      isPaused: false,
      isAutoStarting: false,
    }));
  }, []);

  // Timer countdown logic
  useEffect(() => {
    if (timerState.isRunning && !timerState.isPaused && timerState.timeRemaining > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimerState(prev => {
          const newTimeRemaining = prev.timeRemaining - 1;
          
          if (newTimeRemaining <= 0) {
            // Timer completed
            showTimerCompleteNotification(prev.sessionType);
            
            // Log completed session if it's a work session
            if (prev.sessionType === 'work' && sessionStartTimeRef.current) {
              const endTime = new Date();
              const duration = Math.floor((endTime.getTime() - sessionStartTimeRef.current.getTime()) / 1000);
              
              sessionActions.logSession(
                taskName,
                prev.sessionType,
                sessionStartTimeRef.current,
                endTime,
                duration,
                true
              );
              
              // Notify parent component that session was completed
              onSessionComplete?.(taskName);
            }
            
            // Reset session start time
            sessionStartTimeRef.current = null;
            
            if (prev.sessionType === 'work') {
              // Work session completed - start break timer
              return {
                ...prev,
                timeRemaining: 0,
                isRunning: false,
                isPaused: false,
              };
            } else {
              // Break session completed - return to ready state for work
              return {
                ...prev,
                timeRemaining: 0,
                isRunning: false,
                isPaused: false,
              };
            }
          }
          
          return {
            ...prev,
            timeRemaining: newTimeRemaining,
          };
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timerState.isRunning, timerState.isPaused, timerState.timeRemaining, taskName, sessionActions, onSessionComplete]);

  // Handle session transitions when timer reaches 0
  useEffect(() => {
    if (timerState.timeRemaining === 0 && !timerState.isRunning && !timerState.isPaused) {
      if (timerState.sessionType === 'work') {
        // Work session completed - automatically start break
        startAutoBreakTimer();
      } else if (timerState.sessionType === 'shortBreak') {
        // Break completed - return to work session ready state
        returnToWorkSession();
      }
    }
  }, [timerState.timeRemaining, timerState.isRunning, timerState.isPaused, timerState.sessionType, startAutoBreakTimer, returnToWorkSession]);

  // Cleanup auto-start timeout on unmount or state changes
  useEffect(() => {
    return () => {
      if (autoStartTimeoutRef.current) {
        clearTimeout(autoStartTimeoutRef.current);
        autoStartTimeoutRef.current = null;
      }
    };
  }, []);

  const start = useCallback(async (): Promise<void> => {
    await requestPermissionOnce();
    
    // Cancel auto-start if user manually starts
    if (autoStartTimeoutRef.current) {
      clearTimeout(autoStartTimeoutRef.current);
      autoStartTimeoutRef.current = null;
    }
    
    // Record session start time for work sessions
    if (timerState.sessionType === 'work') {
      sessionStartTimeRef.current = new Date();
    }
    
    setTimerState(prev => ({
      ...prev,
      isRunning: true,
      isPaused: false,
      isAutoStarting: false,
    }));
  }, [requestPermissionOnce, timerState.sessionType]);

  const pause = useCallback((): void => {
    // Cancel auto-start if user pauses during auto-start period
    if (autoStartTimeoutRef.current) {
      clearTimeout(autoStartTimeoutRef.current);
      autoStartTimeoutRef.current = null;
    }
    
    setTimerState(prev => ({
      ...prev,
      isRunning: false,
      isPaused: true,
      isAutoStarting: false,
    }));
  }, []);

  const resume = useCallback((): void => {
    setTimerState(prev => ({
      ...prev,
      isRunning: true,
      isPaused: false,
      isAutoStarting: false,
    }));
  }, []);

  const reset = useCallback((): void => {
    // Cancel auto-start if user resets
    if (autoStartTimeoutRef.current) {
      clearTimeout(autoStartTimeoutRef.current);
      autoStartTimeoutRef.current = null;
    }
    
    // Reset session start time (incomplete session - not logged)
    sessionStartTimeRef.current = null;
    
    setTimerState(prev => ({
      ...prev,
      timeRemaining: prev.totalDuration,
      isRunning: false,
      isPaused: false,
      isAutoStarting: false,
    }));
  }, []);

  const skipBreak = useCallback((): void => {
    // Cancel auto-start if user skips break
    if (autoStartTimeoutRef.current) {
      clearTimeout(autoStartTimeoutRef.current);
      autoStartTimeoutRef.current = null;
    }
    
    // Immediately return to work session
    setTimerState(prev => ({
      ...prev,
      sessionType: 'work',
      timeRemaining: WORK_DURATION,
      totalDuration: WORK_DURATION,
      isRunning: false,
      isPaused: false,
      isAutoStarting: false,
    }));
  }, []);

  const controls: TimerControls = {
    start,
    pause,
    resume,
    reset,
    skipBreak,
  };

  return {
    timerState,
    controls,
    onSessionComplete,
  };
}