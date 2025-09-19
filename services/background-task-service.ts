import * as TaskManager from 'expo-task-manager';

const BACKGROUND_TASK = 'background-task';

// Define the background task
TaskManager.defineTask(BACKGROUND_TASK, async () => {
  try {
    const now = Date.now();
    console.log(`Background task executed at: ${new Date(now).toISOString()}`);

    // Perform background operations here
    // For example: sync data, update cache, send analytics, etc.

    // Simulate some work
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('Background task completed successfully');

    return {
      status: 'success',
      timestamp: now,
    };
  } catch (error) {
    console.error('Background task failed:', error);
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

export async function registerBackgroundTaskAsync() {
  // Note: This is a simplified version. In a real app, you'd typically
  // trigger background tasks based on location changes, app state, etc.
  console.log('Background task registered');
  return true;
}

export async function unregisterBackgroundTaskAsync() {
  return TaskManager.unregisterTaskAsync(BACKGROUND_TASK);
}

export async function isTaskRegisteredAsync() {
  return TaskManager.isTaskRegisteredAsync(BACKGROUND_TASK);
}

export function addTaskEventListener(listener: (event: any) => void) {
  console.warn('addTaskEventListener is not supported in expo-task-manager currently.');
  return () => {};
}
