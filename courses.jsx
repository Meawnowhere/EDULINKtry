import {
  Ubuntu_400Regular,
  Ubuntu_700Bold,
  useFonts,
} from "@expo-google-fonts/ubuntu";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MyCoursesScreen() {
  const [fontsLoaded] = useFonts({ Ubuntu_700Bold, Ubuntu_400Regular });
  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>My Courses</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.coming}>Coming Soon</Text>
        <Text style={styles.sub}>Your enrolled courses will appear here</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  title: {
    fontSize: 17,
    fontFamily: "Ubuntu_700Bold",
    color: "#1A1A2E",
    textAlign: "center",
  },
  body: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  coming: { fontSize: 18, fontFamily: "Ubuntu_700Bold", color: "#1A1A2E" },
  sub: { fontSize: 14, fontFamily: "Ubuntu_400Regular", color: "#9CA3AF" },
});
