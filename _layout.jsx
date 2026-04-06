import {
  Ubuntu_400Regular,
  Ubuntu_500Medium,
  useFonts,
} from "@expo-google-fonts/ubuntu";
import { Tabs } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";

const PURPLE = "#5B3FD9";
const WHITE = "#FFFFFF";
const FADED = "rgba(255,255,255,0.4)";

// ─── Icons ────────────────────────────────────────────────────
const Icon = ({ name, size = 24, color }) => {
  const p = {
    stroke: color,
    strokeWidth: 1.8,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const map = {
    home: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"
        />
        <Path {...p} d="M9 21V12h6v9" />
      </Svg>
    ),
    calendar: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect {...p} x="3" y="4" width="18" height="18" rx="2" />
        <Line {...p} x1="16" y1="2" x2="16" y2="6" />
        <Line {...p} x1="8" y1="2" x2="8" y2="6" />
        <Line {...p} x1="3" y1="10" x2="21" y2="10" />
        <Path {...p} d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </Svg>
    ),
    book: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <Path
          {...p}
          d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
        />
        <Line {...p} x1="12" y1="6" x2="16" y2="6" />
        <Line {...p} x1="12" y1="10" x2="16" y2="10" />
      </Svg>
    ),
    mapPin: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
        <Circle {...p} cx="12" cy="10" r="3" />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Tab config ───────────────────────────────────────────────
const TABS = [
  { name: "home", label: "Home", icon: "home" },
  { name: "schedule", label: "Schedule", icon: "calendar" },
  { name: "courses", label: "My courses", icon: "book" },
  { name: "nearby", label: "Nearby", icon: "mapPin" },
];

// ─── Custom Tab Bar ───────────────────────────────────────────
function MyTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useFonts({ Ubuntu_400Regular, Ubuntu_500Medium });

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {TABS.map((tab, index) => {
        const active = state.index === index;
        const color = active ? WHITE : FADED;

        return (
          <Pressable
            key={tab.name}
            style={styles.tabItem}
            onPress={() => {
              const event = navigation.emit({
                type: "tabPress",
                target: state.routes[index].key,
                canPreventDefault: true,
              });
              if (!active && !event.defaultPrevented) {
                navigation.navigate(tab.name);
              }
            }}
            android_ripple={{
              color: "rgba(255,255,255,0.15)",
              borderless: true,
              radius: 40,
            }}
          >
            <Icon name={tab.icon} size={24} color={color} />
            {fontsLoaded && (
              <Text
                style={[
                  styles.label,
                  {
                    color,
                    fontFamily: active
                      ? "Ubuntu_500Medium"
                      : "Ubuntu_400Regular",
                  },
                ]}
              >
                {tab.label}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

// ─── Layout ───────────────────────────────────────────────────
export default function StudentLayout() {
  return (
    <Tabs
      tabBar={(props) => <MyTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        lazy: true,
      }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="schedule" />
      <Tabs.Screen name="courses" />
      <Tabs.Screen name="nearby" />
      <Tabs.Screen name="profile" options={{ href: null }} />
    </Tabs>
  );
}

// ─── Styles ───────────────────────────────────────────────────
const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: PURPLE,
    paddingTop: 10,
    paddingHorizontal: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    gap: 4,
  },
  label: {
    fontSize: 11,
  },
});
