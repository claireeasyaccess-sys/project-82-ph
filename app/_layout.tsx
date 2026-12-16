import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ProvinceDataProvider } from '../lib/ProvinceDataContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProvinceDataProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: '#0f6e4f' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: '700' },
            }}
          >
            <Stack.Screen name="index" options={{ title: 'Project 82 PH' }} />
            <Stack.Screen name="province/[id]" options={{ title: '' }} />
          </Stack>
        </ProvinceDataProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
