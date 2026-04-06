import {
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
    useFonts,
} from "@expo-google-fonts/ubuntu";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path } from "react-native-svg";
import { useTheme } from "../context/ThemeContext";

// ─── Icons ────────────────────────────────────────────────────
const Icon = ({ name, size = 20, color, strokeWidth = 1.8 }) => {
  const p = {
    stroke: color,
    strokeWidth,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const map = {
    back: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M19 12H5M12 5l-7 7 7 7" />
      </Svg>
    ),
    search: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...p} cx="11" cy="11" r="8" />
        <Path {...p} d="M21 21l-4.35-4.35" />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Enrolled courses — keyed by courseId ────────────────────
// Each entry: { courseId, title, teacher, teacherColor, bg, progress }
const MY_COURSES_DATA = {
  1: {
    courseId: "1",
    title: "Math 2eme AS science",
    teacher: "Amanda",
    teacherInitial: "A",
    teacherColor: "#2D6A4F",
    bg: "#1a472a",
    progress: 70,
  },
  2: {
    courseId: "2",
    title: "Arabic 2eme AS",
    teacher: "Charlotte",
    teacherInitial: "C",
    teacherColor: "#9B2335",
    bg: "#c8a97e",
    progress: 45,
  },
  3: {
    courseId: "3",
    title: "Physics Waves",
    teacher: "Lila",
    teacherInitial: "L",
    teacherColor: "#1D3557",
    bg: "#1D3557",
    progress: 20,
  },
  p1: {
    courseId: "p1",
    title: "Front End Web Development",
    teacher: "Charlotte",
    teacherInitial: "C",
    teacherColor: "#9B2335",
    bg: "#0f0f1a",
    progress: 60,
  },
  p2: {
    courseId: "p2",
    title: "Intro to Design System",
    teacher: "Lila",
    teacherInitial: "L",
    teacherColor: "#2D6A4F",
    bg: "#2D6A4F",
    progress: 35,
  },
  p3: {
    courseId: "p3",
    title: "Advanced Arabic Grammar",
    teacher: "Omar",
    teacherInitial: "O",
    teacherColor: "#9B2335",
    bg: "#9B2335",
    progress: 10,
  },
};

// ─── Course Thumb ─────────────────────────────────────────────
const CourseThumb = ({ bg, initial, size = 68 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: 12,
      backgroundColor: bg,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}
  >
    <Text
      style={{
        fontSize: size * 0.3,
        fontFamily: "Ubuntu_700Bold",
        color: "rgba(255,255,255,0.8)",
      }}
    >
      {initial}
    </Text>
  </View>
);

// ─── Progress Bar ─────────────────────────────────────────────
const ProgressBar = ({ pct, color }) => (
  <View
    style={{
      height: 6,
      backgroundColor: "rgba(0,0,0,0.08)",
      borderRadius: 3,
      overflow: "hidden",
      marginTop: 6,
    }}
  >
    <View
      style={{
        width: `${pct}%`,
        height: 6,
        borderRadius: 3,
        backgroundColor: color,
      }}
    />
  </View>
);

// ─── Screen ───────────────────────────────────────────────────
export default function MyCoursesScreen({ enrolledIds = [] }) {
  const router = useRouter();
  const { C } = useTheme();
  const [search, setSearch] = useState("");

  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  if (!fontsLoaded) return null;

  // Only show courses the student actually enrolled in
  const myCourses =
    enrolledIds.length > 0
      ? enrolledIds.map((id) => MY_COURSES_DATA[id]).filter(Boolean)
      : Object.values(MY_COURSES_DATA); // show all for demo when no prop passed

  const filtered = myCourses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.teacher.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={[s.screen, { backgroundColor: C.bg }]} edges={["top"]}>
      {/* Header */}
      <View
        style={[
          s.header,
          { backgroundColor: C.card, borderBottomColor: C.border },
        ]}
      >
        <TouchableOpacity
          style={[s.backBtn, { backgroundColor: C.bg }]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Icon name="back" size={20} color={C.text} strokeWidth={2} />
        </TouchableOpacity>
        <View style={{ alignItems: "center" }}>
          <Text style={[s.headerTitle, { color: C.text }]}>My Courses</Text>
          <Text style={[s.headerSub, { color: C.primary }]}>
            {filtered.length} Courses
          </Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      {/* Search */}
      <View
        style={[
          s.searchWrap,
          { backgroundColor: C.card, borderBottomColor: C.border },
        ]}
      >
        <View style={[s.searchBar, { backgroundColor: C.bg }]}>
          <Icon name="search" size={16} color={C.textSub} strokeWidth={2} />
          <TextInput
            style={[s.searchInput, { color: C.text }]}
            placeholder="Search your courses..."
            placeholderTextColor={C.textSub}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 40 }}
      >
        {filtered.length === 0 ? (
          <View style={s.emptyBox}>
            <Text style={[s.emptyTitle, { color: C.textMid }]}>
              No courses found
            </Text>
            <Text style={[s.emptySub, { color: C.textSub }]}>
              {myCourses.length === 0
                ? "Enroll in a course to see it here"
                : "Try a different search"}
            </Text>
          </View>
        ) : (
          filtered.map((course) => (
            <TouchableOpacity
              key={course.courseId}
              style={[s.card, { backgroundColor: C.card }]}
              onPress={() => router.push(`/student/course/${course.courseId}`)}
              activeOpacity={0.88}
            >
              <CourseThumb
                bg={course.bg}
                initial={course.teacherInitial}
                size={68}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={[s.courseTitle, { color: C.text }]}
                  numberOfLines={1}
                >
                  {course.title}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 4,
                  }}
                >
                  <View
                    style={[
                      s.miniAvatar,
                      { backgroundColor: course.teacherColor },
                    ]}
                  >
                    <Text style={s.miniAvatarTxt}>{course.teacherInitial}</Text>
                  </View>
                  <Text style={[s.teacherTxt, { color: C.textMid }]}>
                    {course.teacher}
                  </Text>
                </View>
                <ProgressBar pct={course.progress} color={C.primary} />
                <Text style={[s.progressTxt, { color: C.primary }]}>
                  {course.progress}%
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 17, fontFamily: "Ubuntu_700Bold" },
  headerSub: { fontSize: 12, fontFamily: "Ubuntu_500Medium", marginTop: 1 },
  searchWrap: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Ubuntu_400Regular",
    paddingVertical: 0,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 14,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  courseTitle: { fontSize: 14, fontFamily: "Ubuntu_700Bold" },
  miniAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  miniAvatarTxt: { fontSize: 8, fontFamily: "Ubuntu_700Bold", color: "#fff" },
  teacherTxt: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },
  progressTxt: {
    fontSize: 11,
    fontFamily: "Ubuntu_500Medium",
    textAlign: "right",
    marginTop: 2,
  },
  emptyBox: { alignItems: "center", paddingVertical: 60, gap: 8 },
  emptyTitle: { fontSize: 16, fontFamily: "Ubuntu_700Bold" },
  emptySub: { fontSize: 13, fontFamily: "Ubuntu_400Regular" },
});
