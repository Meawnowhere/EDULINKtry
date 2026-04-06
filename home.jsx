import {
  Ubuntu_400Regular,
  Ubuntu_500Medium,
  Ubuntu_700Bold,
  useFonts,
} from "@expo-google-fonts/ubuntu";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { useTheme } from "../context/ThemeContext";

// ─── SVG Icons ────────────────────────────────────────────────
const Icon = ({ name, size = 20, color, strokeWidth = 1.8 }) => {
  const p = {
    stroke: color,
    strokeWidth,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const map = {
    bell: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <Path {...p} d="M13.73 21a2 2 0 0 1-3.46 0" />
      </Svg>
    ),
    search: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...p} cx="11" cy="11" r="8" />
        <Path {...p} d="M21 21l-4.35-4.35" />
      </Svg>
    ),
    filter: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Line {...p} x1="4" y1="6" x2="20" y2="6" />
        <Line {...p} x1="8" y1="12" x2="16" y2="12" />
        <Line {...p} x1="11" y1="18" x2="13" y2="18" />
      </Svg>
    ),
    chevronRight: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M9 18l6-6-6-6" />
      </Svg>
    ),
    user: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <Circle {...p} cx="12" cy="7" r="4" />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Mock Data ────────────────────────────────────────────────

const FEATURED = [
  {
    id: "1",
    title: "Math 2eme AS science",
    price: "2500DA",
    teacher: "amanda",
    ti: "A",
    tc: "#2D6A4F",
    duration: "12h",
    lessons: 8,
    bg: "#1a472a",
    label: "Math",
    keywords: "math science",
  },
  {
    id: "2",
    title: "Arabic 2eme AS",
    price: "2500DA",
    teacher: "Charlotte",
    ti: "C",
    tc: "#9B2335",
    duration: "12h",
    lessons: 8,
    bg: "#c8a97e",
    label: "Arabic",
    keywords: "arabic language",
  },
  {
    id: "3",
    title: "Physics Waves",
    price: "1800DA",
    teacher: "Lila",
    ti: "L",
    tc: "#1D3557",
    duration: "10h",
    lessons: 6,
    bg: "#1D3557",
    label: "Physics",
    keywords: "physics waves science physiques",
  },
];

const POPULAR = [
  {
    id: "p1",
    title: "Frond End Web Development",
    teacher: "Charlotte",
    ti: "C",
    price: "$150",
    duration: "1h 35m",
    lessons: 17,
    bg: "#0f0f1a",
    keywords: "web development frontend english",
  },
  {
    id: "p2",
    title: "Intro to Design System",
    teacher: "Lila",
    ti: "L",
    price: "$75",
    duration: "1h 35m",
    lessons: 17,
    bg: "#2D6A4F",
    keywords: "design ui ux system english",
  },
  {
    id: "p3",
    title: "Advanced Arabic Grammar",
    teacher: "Omar",
    ti: "O",
    price: "1200DA",
    duration: "2h 10m",
    lessons: 12,
    bg: "#9B2335",
    keywords: "arabic grammar language",
  },
];

// ─── Course Image ─────────────────────────────────────────────
const CourseImage = ({ bg, label, width, height, radius = 12 }) => (
  <View
    style={{
      width,
      height,
      borderRadius: radius,
      backgroundColor: bg,
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Svg
      width={width}
      height={height}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      {[0.3, 0.6].map((f, i) => (
        <Line
          key={`h${i}`}
          x1="0"
          y1={height * f}
          x2={width}
          y2={height * f}
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />
      ))}
      {[0.3, 0.6].map((f, i) => (
        <Line
          key={`v${i}`}
          x1={width * f}
          y1="0"
          x2={width * f}
          y2={height}
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />
      ))}
      <Circle
        cx={width * 0.8}
        cy={height * 0.25}
        r={height * 0.3}
        fill="rgba(255,255,255,0.05)"
      />
    </Svg>
    <Text
      style={{
        fontSize: height * 0.22,
        fontFamily: "Ubuntu_700Bold",
        color: "rgba(255,255,255,0.85)",
        letterSpacing: 0.5,
      }}
    >
      {label}
    </Text>
  </View>
);

// ─── Featured Card ────────────────────────────────────────────
const FeaturedCard = ({ item, onPress, C }) => (
  <TouchableOpacity
    style={[styles.featuredCard, { backgroundColor: C.card }]}
    onPress={onPress}
    activeOpacity={0.92}
  >
    <CourseImage
      bg={item.bg}
      label={item.label}
      width={175}
      height={118}
      radius={0}
    />
    <View style={styles.featuredBody}>
      <Text style={[styles.featuredTitle, { color: C.text }]} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={[styles.featuredPrice, { color: C.primary }]}>
        {item.price}
      </Text>
      <View style={styles.teacherRow}>
        <View style={[styles.avatarSm, { backgroundColor: item.tc }]}>
          <Text style={styles.avatarSmTxt}>{item.ti}</Text>
        </View>
        <Text style={[styles.teacherName, { color: C.textMid }]}>
          {item.teacher}
        </Text>
      </View>
      <Text style={[styles.metaTxt, { color: C.textSub }]}>
        {item.duration} • {item.lessons} Lesson
      </Text>
    </View>
  </TouchableOpacity>
);

// ─── Popular Row ──────────────────────────────────────────────
const PopularRow = ({ item, onPress, C }) => (
  <TouchableOpacity
    style={[styles.popularRow, { backgroundColor: C.card }]}
    onPress={onPress}
    activeOpacity={0.88}
  >
    <CourseImage
      bg={item.bg}
      label={item.ti}
      width={68}
      height={68}
      radius={10}
    />
    <View style={styles.popularInfo}>
      <Text style={[styles.popularTitle, { color: C.text }]} numberOfLines={1}>
        {item.title}
      </Text>
      <View style={styles.teacherRow}>
        <View style={[styles.avatarXs, { backgroundColor: C.primary }]}>
          <Text style={styles.avatarXsTxt}>{item.ti}</Text>
        </View>
        <Text style={[styles.popularTeacher, { color: C.textMid }]}>
          {item.teacher}
        </Text>
      </View>
      <Text style={[styles.metaTxt, { color: C.textSub }]}>
        {item.duration} • {item.lessons} Lesson
      </Text>
    </View>
    <View style={styles.popularRight}>
      <Text style={[styles.popularPrice, { color: C.primary }]}>
        {item.price}
      </Text>
      <View
        style={[styles.chevronBox, { backgroundColor: C.gray ?? "#F5F5F5" }]}
      >
        <Icon
          name="chevronRight"
          size={16}
          color={C.textMid}
          strokeWidth={2.2}
        />
      </View>
    </View>
  </TouchableOpacity>
);

// ─── Screen ───────────────────────────────────────────────────
export default function StudentHomeScreen() {
  const router = useRouter();
  const { C } = useTheme();
  const [cat, setCat] = useState("All course");
  const [search, setSearch] = useState("");

  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  if (!fontsLoaded) return null;

  // ─── Search + Category Filter ──────────────────────────────
  const q = search.toLowerCase().trim();

  const matchItem = (item) => {
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.teacher.toLowerCase().includes(q) ||
      (item.keywords && item.keywords.includes(q));

    const matchCat =
      cat === "All course" ||
      item.title.toLowerCase().includes(cat.toLowerCase()) ||
      (item.keywords && item.keywords.includes(cat.toLowerCase()));

    return matchSearch && matchCat;
  };

  const filteredFeatured = FEATURED.filter(matchItem);
  const filteredPopular = POPULAR.filter(matchItem);

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* Top Bar */}
        <View style={[styles.topBar, { backgroundColor: C.card }]}>
          <Text style={[styles.greeting, { color: C.text }]}>Hi, Fatima</Text>
          <View style={styles.topRight}>
            <TouchableOpacity
              style={[styles.iconBtn, { backgroundColor: C.bg }]}
              onPress={() => router.push("/student/notifications")}
            >
              <Icon name="bell" size={19} color={C.text} strokeWidth={1.9} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/student/profile")}>
              <View style={styles.avatarTop}>
                <Icon name="user" size={17} color="#fff" strokeWidth={1.8} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Search */}
        <View style={[styles.searchRow, { backgroundColor: C.card }]}>
          <View style={[styles.searchBar, { backgroundColor: C.bg }]}>
            <Icon name="search" size={16} color={C.textSub} strokeWidth={2} />
            <TextInput
              style={[styles.searchInput, { color: C.text }]}
              placeholder="Search"
              placeholderTextColor={C.textSub}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity
            style={[styles.filterBtn, { backgroundColor: C.bg }]}
          >
            <Icon name="filter" size={18} color={C.text} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Featured */}
        <FlatList
          data={filteredFeatured}
          horizontal
          keyExtractor={(i) => i.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredList}
          renderItem={({ item }) => (
            <FeaturedCard
              item={item}
              C={C}
              onPress={() => router.push(`/student/course/${item.id}`)}
            />
          )}
        />

        {/* Popular header */}
        <View style={styles.sectionHead}>
          <Text style={[styles.sectionTitle, { color: C.text }]}>
            Popular Course
          </Text>
          <TouchableOpacity onPress={() => router.push("/student/courses")}>
            <Text style={[styles.seeAll, { color: C.primary }]}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* Popular list */}
        <View style={styles.popularList}>
          {filteredPopular.map((item) => (
            <PopularRow
              key={item.id}
              item={item}
              C={C}
              onPress={() => router.push(`/student/course/${item.id}`)}
            />
          ))}
        </View>

        {/* Empty state */}
        {filteredFeatured.length === 0 && filteredPopular.length === 0 && (
          <View style={{ alignItems: "center", paddingVertical: 40 }}>
            <Text
              style={{
                color: C.textSub,
                fontFamily: "Ubuntu_400Regular",
                fontSize: 14,
              }}
            >
              No results for "{search}"
            </Text>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles (no color constants — all passed via C) ───────────
const styles = StyleSheet.create({
  screen: { flex: 1 },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
  },
  greeting: { fontSize: 28, fontFamily: "Ubuntu_700Bold", letterSpacing: -0.2 },
  topRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTop: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#C9B99A",
    alignItems: "center",
    justifyContent: "center",
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 14,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Ubuntu_400Regular",
    paddingVertical: 0,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  pills: { paddingHorizontal: 20, gap: 6, paddingBottom: 20, paddingTop: 4 },
  pill: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20 },
  pillTxt: { fontSize: 14, fontFamily: "Ubuntu_500Medium" },

  featuredList: { paddingHorizontal: 20, gap: 14, marginBottom: 28 },
  featuredCard: {
    width: 175,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },
  featuredBody: { padding: 11, gap: 3 },
  featuredTitle: {
    fontSize: 13,
    fontFamily: "Ubuntu_700Bold",
    lineHeight: 19,
    marginBottom: 1,
  },
  featuredPrice: {
    fontSize: 14,
    fontFamily: "Ubuntu_700Bold",
    marginBottom: 3,
  },
  teacherRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  avatarSm: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarSmTxt: { fontSize: 9, fontFamily: "Ubuntu_700Bold", color: "#fff" },
  teacherName: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },
  metaTxt: { fontSize: 11, fontFamily: "Ubuntu_400Regular" },

  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 20, fontFamily: "Ubuntu_700Bold" },
  seeAll: { fontSize: 14, fontFamily: "Ubuntu_500Medium" },

  popularList: { paddingHorizontal: 20, gap: 12 },
  popularRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    padding: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  popularInfo: { flex: 1, gap: 4 },
  popularTitle: { fontSize: 13, fontFamily: "Ubuntu_700Bold" },
  avatarXs: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarXsTxt: { fontSize: 7, fontFamily: "Ubuntu_700Bold", color: "#fff" },
  popularTeacher: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },
  popularRight: { alignItems: "center", gap: 6 },
  popularPrice: { fontSize: 14, fontFamily: "Ubuntu_700Bold" },
  chevronBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
