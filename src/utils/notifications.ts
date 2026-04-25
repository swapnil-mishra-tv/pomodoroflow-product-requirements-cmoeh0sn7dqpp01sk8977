import { NotificationOptions } from '../types';

let notificationPermission: NotificationPermission = 'default';

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    notificationPermission = 'granted';
    return true;
  }

  if (Notification.permission === 'denied') {
    notificationPermission = 'denied';
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    notificationPermission = permission;
    return permission === 'granted';
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
}

export function showNotification(options: NotificationOptions): void {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return;
  }

  if (notificationPermission !== 'granted') {
    console.warn('Notification permission not granted');
    return;
  }

  try {
    const notification = new Notification(options.title, {
      body: options.body,
      icon: options.icon ?? '/vite.svg',
      badge: '/vite.svg',
      requireInteraction: true,
    });

    // Auto-close after 5 seconds
    setTimeout(() => {
      notification.close();
    }, 5000);
  } catch (error) {
    console.error('Error showing notification:', error);
  }
}

export function showTimerCompleteNotification(sessionType: string): void {
  const isWorkSession = sessionType === 'work';
  
  showNotification({
    title: isWorkSession ? 'Work Session Complete!' : 'Break Time Over!',
    body: isWorkSession 
      ? 'Great job! Time for a well-deserved break.' 
      : 'Break time is over. Ready to focus again?',
    icon: '/vite.svg',
  });
}