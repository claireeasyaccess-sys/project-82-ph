import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ProfileProvider } from '../lib/ProfileContext';
import { ProvinceDataProvider } from '../lib/ProvinceDataContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProvinceDataProvider>
          <ProfileProvider>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerStyle: { backgroundColor: '#000' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: '700' },
                headerShadowVisible: false,
                contentStyle: { backgroundColor: '#000' },
              }}
            >
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen
                name="province/[id]"
                options={{ title: '', headerBackTitle: 'Back' }}
              />
              <Stack.Screen
                name="spots/[id]"
                options={{ title: '', headerBackTitle: 'Back' }}
              />
            </Stack>
          </ProfileProvider>
        </ProvinceDataProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
