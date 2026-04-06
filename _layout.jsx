import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import {
  ThemeProvider as AppThemeProvider,
  EnrollmentProvider,
} from "./context/ThemeContext";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <AppThemeProvider>
      <EnrollmentProvider>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen
              name="modal"
              options={{ presentation: "modal", headerShown: true }}
            />
            <Stack.Screen name="student" />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </EnrollmentProvider>
    </AppThemeProvider>
  );
}
