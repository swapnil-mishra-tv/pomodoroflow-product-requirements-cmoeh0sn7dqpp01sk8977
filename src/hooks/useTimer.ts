import { useState, useEffect, useCallback, useRef } from 'react';
import { TimerState, TimerControls, SessionType } from '../types';
import { showTimerCompleteNotification, requestNotificationPermission } from '../utils/notifications';

const WORK_DURATION = 25 * 60; // 25 minutes in seconds

interface UseTimerReturn {
  timerState: TimerState;
  controls: TimerControls;
}

export function useTimer(): UseTimerReturn {
  const [timerState, setTimerState] = useState<TimerState>({
    timeRemaining: WORK_DURATION,
    isRunning: false,
    isPaused: false,
    sessionType: 'work',
    totalDuration: WORK_DURATION,
  });

  const intervalRef = useRef<number | null>(null);
  const hasRequestedPermission = useRef(false);

  // Request notification permission on first interaction
  const requestPermissionOnce = useCallback(async (): Promise<void> => {
    if (!hasRequestedPermission.current) {
      hasRequestedPermission.current = true;
      await requestNotificationPermission();
    }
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
            return {
              ...prev,
              timeRemaining: 0,
              isRunning: false,
              isPaused: false,
            };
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
  }, [timerState.isRunning, timerState.isPaused, timerState.timeRemaining]);

  const start = useCallback(async (): Promise<void> => {
    await requestPermissionOnce();
    
    setTimerState(prev => ({
      ...prev,
      isRunning: true,
      isPaused: false,
    }));
  }, [requestPermissionOnce]);

  const pause = useCallback((): void => {
    setTimerState(prev => ({
      ...prev,
      isRunning: false,
      isPaused: true,
    }));
  }, []);

  const resume = useCallback((): void => {
    setTimerState(prev => ({
      ...prev,
      isRunning: true,
      isPaused: false,
    }));
  }, []);

  const reset = useCallback((): void => {
    setTimerState(prev => ({
      ...prev,
      timeRemaining: prev.totalDuration,
      isRunning: false,
      isPaused: false,
    }));
  }, []);

  const controls: TimerControls = {
    start,
    pause,
    resume,
    reset,
  };

  return {
    timerState,
    controls,
  };
}