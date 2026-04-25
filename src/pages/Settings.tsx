import { useSettings } from '../hooks/useSettings';

export function Settings(): JSX.Element {
  const {
    settings,
    isLoading,
    isSaving,
    errors,
    saveConfirmation,
    updateSetting,
    saveSettings,
    resetToDefaults,
    clearConfirmation,
  } = useSettings();

  const handleWorkDurationChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      updateSetting('workDuration', value);
    }
  };

  const handleBreakDurationChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      updateSetting('breakDuration', value);
    }
  };

  const handleSaveSettings = async (): Promise<void> => {
    await saveSettings();
  };

  const handleResetToDefaults = (): void => {
    resetToDefaults();
  };

  const getFieldError = (field: string): string | null => {
    const error = errors.find(err => err.field === field);
    return error?.message ?? null;
  };

  const hasErrors = errors.length > 0;
  const canSave = !isLoading && !isSaving && !hasErrors;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Settings</h2>
          <p className="text-gray-600">Loading your preferences...</p>
        </div>
        
        <div className="bg-white/60 rounded-2xl p-6 shadow-md animate-pulse">
          <div className="h-4 bg-gray-200 rounded mb-4 w-32"></div>
          <div className="space-y-4">
            <div className="h-12 bg-gray-200 rounded-xl"></div>
            <div className="h-12 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Settings</h2>
        <p className="text-gray-600">Customize your Pomodoro experience</p>
      </div>
      
      {/* Save Confirmation */}
      {saveConfirmation && (
        <div className="bg-green-100 border border-green-300 rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-green-600 text-lg">✓</span>
              <span className="text-green-800 font-medium">{saveConfirmation}</span>
            </div>
            <button
              onClick={clearConfirmation}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
              aria-label="Dismiss confirmation"
            >
              ✕
            </button>
          </div>
        </div>
      )}
      
      <div className="space-y-4">
        <div className="bg-white/60 rounded-2xl p-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-4">Timer Settings</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="work-duration" className="block text-sm font-medium text-gray-700 mb-2">
                Work Duration (1-60 minutes)
              </label>
              <input
                id="work-duration"
                type="number"
                min="1"
                max="60"
                value={settings.workDuration}
                onChange={handleWorkDurationChange}
                className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  getFieldError('workDuration') 
                    ? 'border-red-300 bg-red-50' 
                    : 'border-gray-200'
                }`}
                aria-describedby={getFieldError('workDuration') ? 'work-duration-error' : undefined}
              />
              {getFieldError('workDuration') && (
                <p id="work-duration-error" className="text-red-600 text-sm mt-1">
                  {getFieldError('workDuration')}
                </p>
              )}
            </div>
            
            <div>
              <label htmlFor="break-duration" className="block text-sm font-medium text-gray-700 mb-2">
                Break Duration (1-30 minutes)
              </label>
              <input
                id="break-duration"
                type="number"
                min="1"
                max="30"
                value={settings.breakDuration}
                onChange={handleBreakDurationChange}
                className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                  getFieldError('breakDuration') 
                    ? 'border-red-300 bg-red-50' 
                    : 'border-gray-200'
                }`}
                aria-describedby={getFieldError('breakDuration') ? 'break-duration-error' : undefined}
              />
              {getFieldError('breakDuration') && (
                <p id="break-duration-error" className="text-red-600 text-sm mt-1">
                  {getFieldError('breakDuration')}
                </p>
              )}
            </div>

            {/* General errors */}
            {getFieldError('general') && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                <p className="text-red-600 text-sm">{getFieldError('general')}</p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleSaveSettings}
                disabled={!canSave}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
                  canSave
                    ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:from-rose-600 hover:to-orange-600 shadow-lg hover:shadow-xl transform hover:scale-105'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                aria-label="Save timer settings"
              >
                {isSaving ? 'Saving...' : 'Save Settings'}
              </button>
              
              <button
                onClick={handleResetToDefaults}
                disabled={isLoading || isSaving}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
                  !isLoading && !isSaving
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                aria-label="Reset to default settings"
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
        
        <div className="bg-white/60 rounded-2xl p-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-4">Notifications</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Sound Alerts</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Desktop Notifications</span>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Auto-start Breaks</span>
              <input
                type="checkbox"
                className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
              />
            </label>
          </div>
        </div>
        
        <div className="bg-white/60 rounded-2xl p-6 shadow-md">
          <h3 className="font-semibold text-gray-800 mb-4">Data</h3>
          <div className="space-y-3">
            <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors text-left">
              Export History
            </button>
            <button className="w-full bg-red-100 text-red-700 py-3 px-4 rounded-xl font-medium hover:bg-red-200 transition-colors text-left">
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}