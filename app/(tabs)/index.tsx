import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import NotificationDemo from '@/components/notification-demo';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Expo Notifications & Background Tasks</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Test Notifications</ThemedText>
        <ThemedText>
          Use the buttons below to test scheduling notifications and managing background tasks.
          Make sure to grant notification permissions when prompted.
        </ThemedText>
      </ThemedView>
      <NotificationDemo />
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Features Implemented</ThemedText>
        <ThemedText>
          • Push notification scheduling{'\n'}
          • Background task management{'\n'}
          • Permission handling{'\n'}
          • Cross-platform support (iOS/Android)
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
