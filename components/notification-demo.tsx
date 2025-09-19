import { registerBackgroundTaskAsync, unregisterBackgroundTaskAsync } from '@/services/background-task-service';
import { scheduleNotification } from '@/services/notification-service';
import * as Notifications from 'expo-notifications';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NotificationDemo() {
  const [notificationId, setNotificationId] = useState<string | null>(null);

  const handleScheduleNotification = async () => {
    try {
      const id = await scheduleNotification(
        {
          title: 'Test Notification',
          body: 'This is a test notification from your Expo app!',
          data: { type: 'test' },
        },
        {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 5, // Schedule for 5 seconds from now
        }
      );
      setNotificationId(id);
      Alert.alert('Success', 'Notification scheduled for 5 seconds from now!');
    } catch (error) {
      Alert.alert('Error', 'Failed to schedule notification');
      console.error(error);
    }
  };

  const handleImmediateNotification = async () => {
    try {
      const id = await scheduleNotification(
        {
          title: 'Immediate Notification',
          body: 'This notification appears immediately!',
          data: { type: 'immediate' },
        },
        {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 1, // Schedule for 1 second from now (nearly immediate)
        }
      );
      setNotificationId(id);
      Alert.alert('Success', 'Immediate notification scheduled!');
    } catch (error) {
      Alert.alert('Error', 'Failed to send immediate notification');
      console.error(error);
    }
  };

  const handleBackgroundTask = async () => {
    try {
      await registerBackgroundTaskAsync();
      Alert.alert('Success', 'Background task registered!');
    } catch (error) {
      Alert.alert('Error', 'Failed to register background task');
      console.error(error);
    }
  };

  const handleUnregisterBackgroundTask = async () => {
    try {
      await unregisterBackgroundTaskAsync();
      Alert.alert('Success', 'Background task unregistered!');
    } catch (error) {
      Alert.alert('Error', 'Failed to unregister background task');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications & Background Tasks Demo</Text>

      <TouchableOpacity style={styles.button} onPress={handleScheduleNotification}>
        <Text style={styles.buttonText}>Schedule Notification (5s)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleImmediateNotification}>
        <Text style={styles.buttonText}>Send Immediate Notification</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleBackgroundTask}>
        <Text style={styles.buttonText}>Register Background Task</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleUnregisterBackgroundTask}>
        <Text style={styles.buttonText}>Unregister Background Task</Text>
      </TouchableOpacity>

      {notificationId && (
        <Text style={styles.notificationId}>Last notification ID: {notificationId}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  notificationId: {
    marginTop: 20,
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});
