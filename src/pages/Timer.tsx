import { useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import { TimerDisplay } from '../components/TimerDisplay';
import { TimerControls } from '../components/TimerControls';

export function Timer(): JSX.Element {
  const { timerState, controls } = useTimer();
  const [currentTask, setCurrentTask] = useState<string>('');

  const handleTaskChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setCurrentTask(e.target.value);
  };

  return (
    <div className="text-center space-y-8">
      <div className="bg-gradient-to-br from-rose-100 to-orange-100 rounded-3xl p-8 shadow-lg">
        <div className="mb-6">
          <TimerDisplay timerState={timerState} />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Focus Session</h2>
        <p className="text-gray-600 mb-6">
          {timerState.isRunning && !timerState.isPaused
            ? 'Stay focused! You\'re doing great.'
            : timerState.isPaused
            ? 'Timer paused. Ready to continue?'
            : timerState.timeRemaining === 0
            ? 'Session complete! Great work!'
            : 'Ready to start your productive session?'
          }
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
      </div>
    </div>
  );
}