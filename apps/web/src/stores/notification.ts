import { defineStore } from 'pinia';
import { ref } from 'vue';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface INotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number;
  createdAt: Date;
}

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<INotification[]>([]);
  let nextId = 0;

  function showNotification(
    type: NotificationType,
    title: string,
    message: string,
    duration: number = 5000
  ): string {
    const notification: INotification = {
      id: `notification-${nextId++}`,
      type,
      title,
      message,
      duration,
      createdAt: new Date(),
    };

    notifications.value.push(notification);

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(notification.id);
      }, duration);
    }

    return notification.id;
  }

  function removeNotification(id: string) {
    const index = notifications.value.findIndex((n: INotification) => n.id === id);
    if (index !== -1) {
      notifications.value.splice(index, 1);
    }
  }

  function clearAll() {
    notifications.value = [];
  }

  // Convenience methods
  function showSuccess(title: string, message: string, duration?: number) {
    return showNotification('success', title, message, duration);
  }

  function showError(title: string, message: string, duration?: number) {
    return showNotification('error', title, message, duration);
  }

  function showWarning(title: string, message: string, duration?: number) {
    return showNotification('warning', title, message, duration);
  }

  function showInfo(title: string, message: string, duration?: number) {
    return showNotification('info', title, message, duration);
  }

  return {
    notifications,
    showNotification,
    removeNotification,
    clearAll,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
});