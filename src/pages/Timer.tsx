import { useState, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer';
import { TimerDisplay } from '../components/TimerDisplay';
import { TimerControls } from '../components/TimerControls';

export function Timer(): JSX.Element {
  const [currentTask, setCurrentTask] = useState<string>('');
  const [showSaveConfirmation, setShowSaveConfirmation] = useState<boolean>(false);

  const handleSessionComplete = useCallback((taskName: string): void => {
    // Clear the task input after session is logged
    setCurrentTask('');
    
    // Show save confirmation
    setShowSaveConfirmation(true);
    
    // Hide confirmation after 3 seconds
    setTimeout(() => {
      setShowSaveConfirmation(false);
    }, 3000);
  }, []);

  const { timerState, controls } = useTimer({
    taskName: currentTask,
    onSessionComplete: handleSessionComplete,
  });

  const handleTaskChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setCurrentTask(e.target.value);
  };

  const getSessionTitle = (): string => {
    switch (timerState.sessionType) {
      case 'shortBreak':
      case 'longBreak':
        return 'Break Time';
      default:
        return 'Focus Session';
    }
  };

  const getSessionMessage = (): string => {
    const { isRunning, isPaused, timeRemaining, sessionType, isAutoStarting } = timerState;
    
    if (isAutoStarting) {
      return 'Break timer starting automatically...';
    }
    
    if (sessionType === 'shortBreak' || sessionType === 'longBreak') {
      if (isRunning && !isPaused) {
        return 'Take a well-deserved break! Relax and recharge.';
      } else if (isPaused) {
        return 'Break paused. Ready to continue your rest?';
      } else if (timeRemaining === 0) {
        return 'Break complete! Ready to get back to work?';
      } else {
        return 'Time for a break! Step away and refresh your mind.';
      }
    } else {
      if (isRunning && !isPaused) {
        return 'Stay focused! You\'re doing great.';
      } else if (isPaused) {
        return 'Timer paused. Ready to continue?';
      } else if (timeRemaining === 0) {
        return 'Session complete! Great work!';
      } else {
        return 'Ready to start your productive session?';
      }
    }
  };

  return (
    <div className="text-center space-y-8">
      {/* Save Confirmation */}
      {showSaveConfirmation && (
        <div className="bg-green-100 border border-green-300 rounded-xl p-4 shadow-md animate-pulse">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-green-600 text-lg">✓</span>
            <span className="text-green-800 font-medium">Session saved successfully!</span>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-rose-100 to-orange-100 rounded-3xl p-8 shadow-lg">
        <div className="mb-6">
          <TimerDisplay timerState={timerState} />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{getSessionTitle()}</h2>
        <p className="text-gray-600 mb-6">
          {getSessionMessage()}
        </p>
        
        <TimerControls timerState={timerState} controls={controls} />
      </div>
      
      <div className="bg-white/60 rounded-2xl p-6 shadow-md">
        <h3 className="font-semibold text-gray-800 mb-3">Current Task</h3>
        <input
          type="text"
          placeholder="What are you working on?"
          value={currentTask}
          onChange={handleTaskChange}
          className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          aria-label="Current task description"
        />
        {currentTask.trim() && (
          <p className="text-sm text-gray-500 mt-2">
            This task will be saved when your session completes
          </p>
        )}
      </div>
    </div>
  );
}