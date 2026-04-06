import { createContext, useContext, useState } from "react";
import { useColorScheme } from "react-native";

// ═══════════════════════════════════════════
//  THEME
// ═══════════════════════════════════════════
export const LIGHT = {
  primary: "#6B4EFF",
  primaryLight: "#EDE9FF",
  white: "#FFFFFF",
  bg: "#F5F5F5",
  card: "#FFFFFF",
  text: "#1A1A2E",
  textSub: "#9CA3AF",
  textMid: "#6B7280",
  border: "#F0F0F0",
  divider: "#F3F4F6",
  danger: "#EF4444",
  dangerBg: "#FEF2F2",
  success: "#22C55E",
  yellow: "#F59E0B",
  inputBg: "#FFFFFF",
  inputBorder: "#E5E7EB",
};

export const DARK = {
  primary: "#7C5FFF",
  primaryLight: "#2D2060",
  white: "#1A1A2E",
  bg: "#0F0F1A",
  card: "#1E1E30",
  text: "#F0F0FF",
  textSub: "#6B7280",
  textMid: "#9CA3AF",
  border: "#2A2A3E",
  divider: "#2A2A3E",
  danger: "#EF4444",
  dangerBg: "#2D1515",
  success: "#22C55E",
  yellow: "#F59E0B",
  inputBg: "#1E1E30",
  inputBorder: "#2A2A3E",
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState("system");
  const resolved =
    themeMode === "system" ? (systemScheme ?? "light") : themeMode;
  const C = resolved === "dark" ? DARK : LIGHT;
  return (
    <ThemeContext.Provider value={{ C, themeMode, setThemeMode, resolved }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

// ═══════════════════════════════════════════
//  ENROLLMENT
// ═══════════════════════════════════════════
const EnrollmentContext = createContext(null);

export function EnrollmentProvider({ children }) {
  const [enrolledIds, setEnrolledIds] = useState([]); // courseId strings
  const [waitlistedIds, setWaitlistedIds] = useState([]);

  const enroll = (id) =>
    setEnrolledIds((p) => (p.includes(id) ? p : [...p, id]));
  const waitlist = (id) =>
    setWaitlistedIds((p) => (p.includes(id) ? p : [...p, id]));
  const isEnrolled = (id) => enrolledIds.includes(id);
  const isWaitlisted = (id) => waitlistedIds.includes(id);

  return (
    <EnrollmentContext.Provider
      value={{ enrolledIds, enroll, waitlist, isEnrolled, isWaitlisted }}
    >
      {children}
    </EnrollmentContext.Provider>
  );
}

export function useEnrollment() {
  return useContext(EnrollmentContext);
}
