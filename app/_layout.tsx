// app/_layout.tsx

import "../global.css";
import "react-native-url-polyfill/auto";
import { useEffect } from "react";
import { View } from "react-native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { vars } from "nativewind";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  Geist_400Regular,
  Geist_400Regular_Italic,
  Geist_500Medium,
  Geist_600SemiBold,
  Geist_600SemiBold_Italic,
  Geist_700Bold,
  Geist_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/geist";
import { AuthProvider } from "@/hooks/useAuth";
import { UserSettingsProvider, useUserSettings } from "@/hooks/useUserSettings";
import { I18nProvider } from "@/hooks/useI18n";
import { NotificationListener } from "@/components/shared/NotificationListener";
import { NotificationsProvider } from "@/hooks/useNotifications";
import { OnlineProvider } from "@/hooks/useOnlineStatus";
import { OfflineBanner } from "@/components/shared/OfflineBanner";
import { ThemeProvider, useTheme } from "@/hooks/useTheme";
import { BottomNav } from "@/components/shared/BottomNav";
import { NavChromeProvider } from "@/hooks/useNavChrome";

SplashScreen.preventAutoHideAsync().catch(() => {});

function I18nBridge({ children }: { children: React.ReactNode }) {
  const { settings } = useUserSettings();
  return <I18nProvider lang={settings.language}>{children}</I18nProvider>;
}

function Shell() {
  const { tokens, isDark, colors, ready } = useTheme();
  const [fontsLoaded] = useFonts({
    Geist_400Regular,
    Geist_400Regular_Italic,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_600SemiBold_Italic,
    Geist_700Bold,
    Geist_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded && ready) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded, ready]);

  if (!fontsLoaded || !ready) return null;

  return (
    // vars() publishes the design tokens as CSS variables, which is what makes
    // every `bg-bg` / `text-muted` / `border-border` class theme-aware.
    <View style={[{ flex: 1 }, vars(tokens)]} className="bg-bg">
      <StatusBar style={isDark ? "light" : "dark"} />
      <AuthProvider>
       <OnlineProvider>
       <UserSettingsProvider>
        <I18nBridge>
         <NavChromeProvider>
          <NotificationsProvider>
          <NotificationListener />
          <View className="w-full max-w-md flex-1 self-center bg-bg">
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.bg },
                animation: "fade",
              }}
            />
          </View>
          <OfflineBanner />
          <BottomNav />
          </NotificationsProvider>
         </NavChromeProvider>
        </I18nBridge>
       </UserSettingsProvider>
       </OnlineProvider>
      </AuthProvider>
    </View>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <Shell />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
