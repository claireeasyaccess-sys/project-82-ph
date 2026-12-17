import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ProfileProvider } from '../lib/ProfileContext';
import { ProvinceDataProvider } from '../lib/ProvinceDataContext';
import { COLORS } from '../lib/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProvinceDataProvider>
          <ProfileProvider>
            <StatusBar style="dark" />
            <Stack
              screenOptions={{
                headerStyle: { backgroundColor: COLORS.card },
                headerTintColor: COLORS.textPrimary,
                headerTitleStyle: { fontWeight: '700' },
                headerShadowVisible: true,
                contentStyle: { backgroundColor: COLORS.bg },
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
