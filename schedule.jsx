import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function ScheduleScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Schedule</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.emoji}>📅</Text>
        <Text style={styles.coming}>Coming Soon</Text>
        <Text style={styles.sub}>Your class schedule will appear here</Text>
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
    fontWeight: "700",
    color: "#1A1A2E",
    textAlign: "center",
  },
  body: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  emoji: { fontSize: 48 },
  coming: { fontSize: 18, fontWeight: "700", color: "#1A1A2E" },
  sub: { fontSize: 14, color: "#9CA3AF" },
});
