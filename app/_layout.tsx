import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  router,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import "react-native-reanimated";
import { Provider, useDispatch, useSelector } from "react-redux";

import { setUser } from "@/features/auth/authSlice";
import { useColorScheme } from "@/hooks/useColorScheme";
import { loadSession } from "@/lib/session";
import type { RootState } from "@/store";
import { store } from "@/store";

export { ErrorBoundary } from "expo-router";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RootLayoutNav />
      </QueryClientProvider>
    </Provider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    loadSession().then((saved) => {
      if (saved) dispatch(setUser(saved));
      setSessionChecked(true);
    });
  }, [dispatch]);

  useEffect(() => {
    if (!sessionChecked) return;
    if (user) {
      router.replace("/(tabs)/home" as any);
    } else {
      router.replace("/(auth)/login" as any);
    }
  }, [user, sessionChecked]);

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="spot/[id]" options={{ headerShown: false }} />
          <Stack.Screen
            name="spot/[id]/rate"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="spot/[id]/confirmation"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="modal" options={{ presentation: "modal" }} />
        </Stack>
      </ThemeProvider>
    </Provider>
  );
}
