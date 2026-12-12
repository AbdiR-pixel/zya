import * as Notifications from 'expo-notifications';

const REMINDER_HOUR = 18;

/** Demandée seulement quand l'utilisatrice active le rappel, jamais au lancement. */
export async function enableDailyReminder(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  const permission = current.granted ? current : await Notifications.requestPermissionsAsync();
  if (!permission.granted) return false;

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Révision', body: 'Courage, fais 15 min aujourd’hui.' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: REMINDER_HOUR, minute: 0 },
  });
  return true;
}

export async function disableDailyReminder(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
