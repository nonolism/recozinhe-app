import { SpaceGrotesk_500Medium, SpaceGrotesk_700Bold, useFonts } from '@expo-google-fonts/space-grotesk';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNavigationContainerRef, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from './src/auth';
import BottomBar from './src/components/BottomBar';
import NavigationRail from './src/components/NavigationRail';
import { DialogProvider } from './src/dialog';
import { useLayout } from './src/layout';
import { Loading } from './src/components/ui';
import CameraScreen from './src/screens/CameraScreen';
import CookedRecipesScreen from './src/screens/CookedRecipesScreen';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import PhotoHistoryScreen from './src/screens/PhotoHistoryScreen';
import PhotoResultScreen from './src/screens/PhotoResultScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import RecipesScreen, { SuggestedRecipesScreen } from './src/screens/RecipesScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();


const ACTIVE_BY_ROUTE = {
  Home: 'home',
  PhotoResult: 'home',
  Suggested: 'home',
  Recipes: 'recipes',
  RecipeDetail: 'recipes',
  Profile: 'profile',
  PhotoHistory: 'profile',
  CookedRecipes: 'profile',
};
const Tab = createBottomTabNavigator();

const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.background } };

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const current = state.routes[state.index].name;
        const active = { Home: 'home', Recipes: 'recipes', Profile: 'profile' }[current];
        return <BottomBar navigation={navigation} active={active} />;
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Recipes" component={RecipesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function Routes({ currentRoute }) {
  const { token, loading } = useAuth();
  const { rail } = useLayout();

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Loading />
      </View>
    );
  }

  const stack = (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      {token ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="Camera" component={CameraScreen} options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="PhotoResult" component={PhotoResultScreen} />
          <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
          <Stack.Screen name="Suggested" component={SuggestedRecipesScreen} />
          <Stack.Screen name="PhotoHistory" component={PhotoHistoryScreen} />
          <Stack.Screen name="CookedRecipes" component={CookedRecipesScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );

  if (token && rail) {
    return (
      <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.background }}>
        <NavigationRail
          active={ACTIVE_BY_ROUTE[currentRoute] || 'home'}
          onNavigate={(screen) => navigationRef.navigate('Main', { screen })}
          onCamera={() => navigationRef.navigate('Camera')}
        />
        <View style={{ flex: 1 }}>{stack}</View>
      </View>
    );
  }
  return stack;
}

export default function App() {
  const [fontsLoaded] = useFonts({ SpaceGrotesk_500Medium, SpaceGrotesk_700Bold });
  const [currentRoute, setCurrentRoute] = useState('Home');
  const updateRoute = () => setCurrentRoute(navigationRef.getCurrentRoute()?.name);
  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <DialogProvider>
          <NavigationContainer
            ref={navigationRef}
            theme={theme}
            onReady={updateRoute}
            onStateChange={updateRoute}
            documentTitle={{ formatter: () => 'ReCozinhe' }}
          >
            <StatusBar style="dark" />
            <Routes currentRoute={currentRoute} />
          </NavigationContainer>
        </DialogProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
