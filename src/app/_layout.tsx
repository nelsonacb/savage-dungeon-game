import { useFonts } from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const MENU_ROUTES = ['/', '/settings', '/shop', '/multiplayer'];

export default function RootLayout() {
  const pathname = usePathname();

  const [fontsLoaded] = useFonts({
    'MedievalSharp-Regular': require('@/assets/fonts/MedievalSharp-Regular.ttf'),
    'PixelifySans-Regular': require('@/assets/fonts/PixelifySans-Regular.ttf'),
    'PixelifySans-Bold': require('@/assets/fonts/PixelifySans-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          color='#D2B48C'
          size='large'
        />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: '#2E1A0F',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
