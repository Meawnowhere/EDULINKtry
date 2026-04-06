import {
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
    useFonts,
} from "@expo-google-fonts/ubuntu";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path, Polygon } from "react-native-svg";

// ─── Colors ───────────────────────────────────────────────────
const C = {
  primary: "#5B3FD9",
  primaryBg: "#EDE9FF",
  white: "#FFFFFF",
  bg: "#F7F7F7",
  text: "#1A1A2E",
  textSub: "#9CA3AF",
  textMid: "#6B7280",
  border: "#F0F0F0",
  star: "#F59E0B",
  gray: "#F5F5F5",
};

// ─── Icons ────────────────────────────────────────────────────
const Icon = ({ name, size = 20, color = C.text, strokeWidth = 1.8 }) => {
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
    chevronRight: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M9 18l6-6-6-6" />
      </Svg>
    ),
    star: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill={color}
          stroke={color}
          strokeWidth="0.5"
        />
      </Svg>
    ),
    starHalf: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill="none"
          stroke={C.star}
          strokeWidth="1.5"
        />
        <Path
          fill={C.star}
          d="M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 L12 2Z"
        />
      </Svg>
    ),
    starEmpty: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill="none"
          stroke={C.star}
          strokeWidth="1.5"
        />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Star Row ─────────────────────────────────────────────────
const StarRow = ({ rating, size = 15 }) => (
  <View style={{ flexDirection: "row", gap: 2 }}>
    {[1, 2, 3, 4, 5].map((i) => {
      const full = i <= Math.floor(rating);
      const half = !full && i - 0.5 <= rating;
      return (
        <Icon
          key={i}
          name={full ? "star" : half ? "starHalf" : "starEmpty"}
          size={size}
          color={C.star}
        />
      );
    })}
  </View>
);

// ─── Avatar placeholder ───────────────────────────────────────
const AvatarCircle = ({ initial, color, size = 90 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: color,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: C.white,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 6,
    }}
  >
    <Text
      style={{
        fontSize: size * 0.4,
        fontFamily: "Ubuntu_700Bold",
        color: C.white,
      }}
    >
      {initial}
    </Text>
  </View>
);

// ─── Course Image placeholder ─────────────────────────────────
const CourseThumb = ({ bg, label, size = 70 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: 10,
      backgroundColor: bg,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}
  >
    <Svg width={size} height={size} style={{ position: "absolute" }}>
      <Circle
        cx={size * 0.8}
        cy={size * 0.3}
        r={size * 0.35}
        fill="rgba(255,255,255,0.06)"
      />
    </Svg>
    <Text
      style={{
        fontSize: size * 0.25,
        fontFamily: "Ubuntu_700Bold",
        color: "rgba(255,255,255,0.8)",
      }}
    >
      {label}
    </Text>
  </View>
);

// ─── Progress bar ─────────────────────────────────────────────
const ProgressBar = ({ pct, color = C.primary }) => (
  <View style={styles.barTrack}>
    <View
      style={[styles.barFill, { width: `${pct}%`, backgroundColor: color }]}
    />
  </View>
);

// ─── Mock teacher data ────────────────────────────────────────
const TEACHERS = {
  lila: {
    name: "Lila",
    initial: "L",
    color: "#1D3557",
    role: "Teacher",
    rating: 4.5,
    ratingCount: 34,
    reviewCount: 34,
    bio: "Hi, I'm Lila. I'm a UI/UX Designer by trade and a teacher at heart. You can find me in the classroom as much as in the design studio. I believe learning should be visual, practical, and fun. I have been teaching for over 6 years across design and technology subjects.",
    offeredCourses: [
      {
        id: "p2",
        title: "Intro to Design System",
        teacher: "Lila",
        ti: "L",
        price: "$75",
        duration: "1h 35m",
        lessons: 17,
        bg: "#2D6A4F",
        label: "Design",
        progress: 70,
        enrolled: true,
      },
      {
        id: "p2b",
        title: "UI/UX Fundamentals",
        teacher: "Lila",
        ti: "L",
        price: "4000DA",
        duration: "2h 10m",
        lessons: 14,
        bg: "#1D3557",
        label: "UX",
        progress: null,
        enrolled: false,
      },
    ],
    similarCourses: [
      {
        id: "p1",
        title: "Frond End Web Development",
        teacher: "Charlotte",
        ti: "C",
        price: "$150",
        duration: "1h 35m",
        lessons: 17,
        bg: "#0f0f1a",
        label: "Web",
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
        label: "AR",
      },
    ],
  },
  amanda: {
    name: "Amanda",
    initial: "A",
    color: "#2D6A4F",
    role: "Teacher",
    rating: 4.8,
    ratingCount: 52,
    reviewCount: 52,
    bio: "Hi, I'm Amanda. I have been teaching Mathematics for over 10 years with a focus on BAC preparation. My approach combines deep theory with practical problem solving, helping students build real confidence before exams.",
    offeredCourses: [
      {
        id: "1",
        title: "Math 2eme AS science",
        teacher: "Amanda",
        ti: "A",
        price: "2500DA",
        duration: "12h",
        lessons: 8,
        bg: "#1a472a",
        label: "Math",
        progress: null,
        enrolled: false,
      },
    ],
    similarCourses: [
      {
        id: "3",
        title: "Physics Waves",
        teacher: "Lila",
        ti: "L",
        price: "1800DA",
        duration: "10h",
        lessons: 6,
        bg: "#1D3557",
        label: "PHY",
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
        label: "DSN",
      },
    ],
  },
  charlotte: {
    name: "Charlotte",
    initial: "C",
    color: "#9B2335",
    role: "Teacher",
    rating: 4.2,
    ratingCount: 18,
    reviewCount: 18,
    bio: "Charlotte here. I teach Arabic language and Web Development — yes, quite the combination! I believe structure and creativity go hand in hand, whether you are writing a sentence or writing code.",
    offeredCourses: [
      {
        id: "2",
        title: "Arabic 2eme AS",
        teacher: "Charlotte",
        ti: "C",
        price: "2500DA",
        duration: "12h",
        lessons: 8,
        bg: "#c8a97e",
        label: "AR",
        progress: 45,
        enrolled: true,
      },
      {
        id: "p1",
        title: "Front End Web Dev",
        teacher: "Charlotte",
        ti: "C",
        price: "$150",
        duration: "1h 35m",
        lessons: 17,
        bg: "#0f0f1a",
        label: "Web",
        progress: null,
        enrolled: false,
      },
    ],
    similarCourses: [
      {
        id: "1",
        title: "Math 2eme AS science",
        teacher: "Amanda",
        ti: "A",
        price: "2500DA",
        duration: "12h",
        lessons: 8,
        bg: "#1a472a",
        label: "Math",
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
        label: "DSN",
      },
    ],
  },
};

const DEFAULT_TEACHER = TEACHERS["lila"];

// ─── Screen ───────────────────────────────────────────────────
export default function TeacherProfileScreen() {
  const router = useRouter();
  const { teacherId } = useLocalSearchParams();
  const teacher = TEACHERS[teacherId?.toLowerCase()] ?? DEFAULT_TEACHER;

  const [bioExpanded, setBioExpanded] = useState(false);

  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* ── Back Button ── */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Icon name="back" size={20} color={C.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* ── Profile Header ── */}
        <View style={styles.profileHeader}>
          <AvatarCircle
            initial={teacher.initial}
            color={teacher.color}
            size={90}
          />

          <View style={styles.nameRow}>
            <Text style={styles.teacherName}>{teacher.name}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleTxt}>{teacher.role}</Text>
            </View>
          </View>

          {/* Stars */}
          <View style={styles.ratingRow}>
            <StarRow rating={teacher.rating} size={16} />
            <Text style={styles.ratingNum}>{teacher.rating}</Text>
            <Text style={styles.ratingMeta}>
              · {teacher.ratingCount} ratings · {teacher.reviewCount} reviews
            </Text>
          </View>
        </View>

        {/* ── Description Tab ── */}
        <View style={styles.tabRow}>
          <View style={styles.tabActive}>
            <Text style={styles.tabActiveTxt}>Descriptions</Text>
          </View>
        </View>

        <View style={styles.bioSection}>
          <Text
            style={styles.bioTxt}
            numberOfLines={bioExpanded ? undefined : 3}
          >
            {teacher.bio}
          </Text>
          <TouchableOpacity
            onPress={() => setBioExpanded(!bioExpanded)}
            activeOpacity={0.7}
          >
            <Text style={styles.readMore}>
              {bioExpanded ? "...show less" : "...read more"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* ── Offered Courses ── */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Offered Courses</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {teacher.offeredCourses.map((course) => (
            <TouchableOpacity
              key={course.id}
              style={styles.courseRow}
              onPress={() => router.push(`/student/course/${course.id}`)}
              activeOpacity={0.88}
            >
              <CourseThumb bg={course.bg} label={course.label} size={68} />
              <View style={styles.courseInfo}>
                <Text style={styles.courseTitle} numberOfLines={1}>
                  {course.title}
                </Text>

                {/* Teacher mini row */}
                <View style={styles.courseMetaRow}>
                  <View
                    style={[
                      styles.miniAvatar,
                      { backgroundColor: teacher.color },
                    ]}
                  >
                    <Text style={styles.miniAvatarTxt}>{course.ti}</Text>
                  </View>
                  <Text style={styles.courseMeta}>{course.teacher}</Text>
                </View>

                {/* Either progress bar (enrolled) or price + chevron */}
                {course.enrolled && course.progress !== null ? (
                  <View style={styles.progressWrap}>
                    <ProgressBar pct={course.progress} />
                    <Text style={styles.progressTxt}>{course.progress}%</Text>
                  </View>
                ) : (
                  <View style={styles.priceRow}>
                    <Text style={styles.courseDuration}>
                      {course.duration} • {course.lessons} Lesson
                    </Text>
                    <Text style={styles.coursePrice}>{course.price}</Text>
                  </View>
                )}
              </View>

              {!course.enrolled && (
                <Icon
                  name="chevronRight"
                  size={18}
                  color={C.textMid}
                  strokeWidth={2}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.divider} />

        {/* ── Similar Courses ── */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Similar Courses</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {teacher.similarCourses.map((course) => (
            <TouchableOpacity
              key={course.id}
              style={styles.courseRow}
              onPress={() => router.push(`/student/course/${course.id}`)}
              activeOpacity={0.88}
            >
              <CourseThumb bg={course.bg} label={course.label} size={68} />
              <View style={styles.courseInfo}>
                <Text style={styles.courseTitle} numberOfLines={1}>
                  {course.title}
                </Text>
                <View style={styles.courseMetaRow}>
                  <View
                    style={[styles.miniAvatar, { backgroundColor: "#6B4EFF" }]}
                  >
                    <Text style={styles.miniAvatarTxt}>{course.ti}</Text>
                  </View>
                  <Text style={styles.courseMeta}>{course.teacher}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.courseDuration}>
                    {course.duration} • {course.lessons} Lesson
                  </Text>
                  <Text style={styles.coursePrice}>{course.price}</Text>
                </View>
              </View>
              <Icon
                name="chevronRight"
                size={18}
                color={C.textMid}
                strokeWidth={2}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.white },

  topBar: { paddingHorizontal: 16, paddingVertical: 10 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.gray,
    alignItems: "center",
    justifyContent: "center",
  },

  // Profile header
  profileHeader: {
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 20,
    gap: 10,
  },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  teacherName: { fontSize: 24, fontFamily: "Ubuntu_700Bold", color: C.text },
  roleBadge: {
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  roleTxt: { fontSize: 12, fontFamily: "Ubuntu_400Regular", color: C.textMid },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  ratingNum: { fontSize: 14, fontFamily: "Ubuntu_700Bold", color: C.text },
  ratingMeta: {
    fontSize: 12,
    fontFamily: "Ubuntu_400Regular",
    color: C.textSub,
  },

  // Tab
  tabRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingHorizontal: 20,
  },
  tabActive: {
    paddingBottom: 10,
    paddingHorizontal: 4,
    borderBottomWidth: 2,
    borderBottomColor: C.text,
  },
  tabActiveTxt: { fontSize: 15, fontFamily: "Ubuntu_700Bold", color: C.text },

  // Bio
  bioSection: { paddingHorizontal: 20, paddingVertical: 16 },
  bioTxt: {
    fontSize: 14,
    fontFamily: "Ubuntu_400Regular",
    color: C.textMid,
    lineHeight: 22,
  },
  readMore: {
    fontSize: 13,
    fontFamily: "Ubuntu_500Medium",
    color: C.primary,
    marginTop: 2,
  },

  divider: { height: 8, backgroundColor: C.bg },

  // Sections
  section: { paddingHorizontal: 16, paddingVertical: 14 },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontFamily: "Ubuntu_700Bold", color: C.text },
  seeAll: { fontSize: 13, fontFamily: "Ubuntu_500Medium", color: C.primary },

  // Course rows
  courseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    backgroundColor: C.white,
    borderRadius: 14,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  courseInfo: { flex: 1, gap: 5 },
  courseTitle: { fontSize: 14, fontFamily: "Ubuntu_700Bold", color: C.text },
  courseMetaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  miniAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  miniAvatarTxt: { fontSize: 8, fontFamily: "Ubuntu_700Bold", color: C.white },
  courseMeta: {
    fontSize: 12,
    fontFamily: "Ubuntu_400Regular",
    color: C.textMid,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  courseDuration: {
    fontSize: 11,
    fontFamily: "Ubuntu_400Regular",
    color: C.textSub,
  },
  coursePrice: { fontSize: 14, fontFamily: "Ubuntu_700Bold", color: C.primary },

  // Progress
  progressWrap: { gap: 4 },
  barTrack: {
    height: 6,
    backgroundColor: C.border,
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: { height: 6, borderRadius: 3 },
  progressTxt: {
    fontSize: 11,
    fontFamily: "Ubuntu_500Medium",
    color: C.primary,
    textAlign: "right",
  },
});
