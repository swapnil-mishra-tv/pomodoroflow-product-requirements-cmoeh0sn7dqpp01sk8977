import { useState, useCallback, useEffect } from 'react';
import { TimerSettings } from '../types';
import { getItem, setItem } from '../services/localStorage';

const SETTINGS_STORAGE_KEY = 'pomodoro-settings';

const DEFAULT_SETTINGS: TimerSettings = {
  workDuration: 25,
  breakDuration: 5,
};

interface ValidationError {
  field: string;
  message: string;
}

interface UseSettingsReturn {
  settings: TimerSettings;
  isLoading: boolean;
  isSaving: boolean;
  errors: ValidationError[];
  saveConfirmation: string | null;
  updateSetting: (field: keyof TimerSettings, value: number) => void;
  saveSettings: () => Promise<void>;
  resetToDefaults: () => void;
  clearConfirmation: () => void;
}

export function useSettings(): UseSettingsReturn {
  const [settings, setSettings] = useState<TimerSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [saveConfirmation, setSaveConfirmation] = useState<string | null>(null);

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const savedSettings = getItem<TimerSettings>(SETTINGS_STORAGE_KEY);
      if (savedSettings) {
        setSettings(savedSettings);
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const validateSettings = useCallback((settingsToValidate: TimerSettings): ValidationError[] => {
    const validationErrors: ValidationError[] = [];

    // Validate work duration (1-60 minutes)
    if (!Number.isInteger(settingsToValidate.workDuration) || settingsToValidate.workDuration < 1 || settingsToValidate.workDuration > 60) {
      validationErrors.push({
        field: 'workDuration',
        message: 'Work duration must be between 1 and 60 minutes',
      });
    }

    // Validate break duration (1-30 minutes)
    if (!Number.isInteger(settingsToValidate.breakDuration) || settingsToValidate.breakDuration < 1 || settingsToValidate.breakDuration > 30) {
      validationErrors.push({
        field: 'breakDuration',
        message: 'Break duration must be between 1 and 30 minutes',
      });
    }

    return validationErrors;
  }, []);

  const updateSetting = useCallback((field: keyof TimerSettings, value: number): void => {
    setSettings(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear errors for this field when user starts typing
    setErrors(prev => prev.filter(error => error.field !== field));
    
    // Clear any existing confirmation message
    setSaveConfirmation(null);
  }, []);

  const saveSettings = useCallback(async (): Promise<void> => {
    setIsSaving(true);
    setErrors([]);
    setSaveConfirmation(null);

    try {
      // Validate settings before saving
      const validationErrors = validateSettings(settings);
      
      if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
      }

      // Save to localStorage
      setItem(SETTINGS_STORAGE_KEY, settings);
      
      // Show success confirmation
      setSaveConfirmation('Settings saved successfully!');
      
      // Auto-clear confirmation after 3 seconds
      setTimeout(() => {
        setSaveConfirmation(null);
      }, 3000);
      
    } catch (error) {
      console.error('Failed to save settings:', error);
      setErrors([{
        field: 'general',
        message: 'Failed to save settings. Please try again.',
      }]);
    } finally {
      setIsSaving(false);
    }
  }, [settings, validateSettings]);

  const resetToDefaults = useCallback((): void => {
    setSettings(DEFAULT_SETTINGS);
    setErrors([]);
    setSaveConfirmation('Settings reset to defaults');
    
    // Auto-clear confirmation after 3 seconds
    setTimeout(() => {
      setSaveConfirmation(null);
    }, 3000);
  }, []);

  const clearConfirmation = useCallback((): void => {
    setSaveConfirmation(null);
  }, []);

  return {
    settings,
    isLoading,
    isSaving,
    errors,
    saveConfirmation,
    updateSetting,
    saveSettings,
    resetToDefaults,
    clearConfirmation,
  };
}