import { Redirect } from 'expo-router'
import { Platform } from 'react-native'
import { LandingScreen } from '../src/screens/LandingScreen'
import { useAuthStore } from '../src/store/auth'

export default function Index() {
  const isAuthenticated = useAuthStore(state => !!state.session || state.isDemoMode)
  if (Platform.OS === 'web') {
    return isAuthenticated ? <Redirect href="/(tabs)" /> : <LandingScreen />
  }
  return <Redirect href="/(auth)/login" />
}
