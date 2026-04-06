import {
  Ubuntu_400Regular,
  Ubuntu_500Medium,
  Ubuntu_700Bold,
  useFonts,
} from "@expo-google-fonts/ubuntu";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Line, Path, Polygon } from "react-native-svg";
import { useEnrollment, useTheme } from "../../context/ThemeContext";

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
    back: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M19 12H5M12 5l-7 7 7 7" />
      </Svg>
    ),
    clock: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...p} cx="12" cy="12" r="9" />
        <Path {...p} d="M12 7v5l3 3" />
      </Svg>
    ),
    school: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <Path {...p} d="M9 22V12h6v10" />
      </Svg>
    ),
    star: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill={color}
          stroke={color}
          strokeWidth="1"
        />
      </Svg>
    ),
    starEmpty: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
        />
      </Svg>
    ),
    close: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M18 6L6 18M6 6l12 12" />
      </Svg>
    ),
    edit: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
        />
        <Path
          {...p}
          d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
        />
      </Svg>
    ),
    users: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <Circle {...p} cx="9" cy="7" r="4" />
        <Path {...p} d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <Path {...p} d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Svg>
    ),
    bell: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <Path {...p} d="M13.73 21a2 2 0 0 1-3.46 0" />
      </Svg>
    ),
    lock: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z"
        />
        <Path {...p} d="M7 11V7a5 5 0 0 1 10 0v4" />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Star Rating Display ──────────────────────────────────────
const StarRow = ({ rating, size = 14, color = "#F59E0B" }) => (
  <View style={{ flexDirection: "row", gap: 2 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Icon
        key={i}
        name={i <= Math.round(rating) ? "star" : "starEmpty"}
        size={size}
        color={color}
      />
    ))}
  </View>
);

// ─── Interactive Star Picker ──────────────────────────────────
const StarPicker = ({ value, onChange }) => (
  <View style={{ flexDirection: "row", gap: 8 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <TouchableOpacity key={i} onPress={() => onChange(i)} activeOpacity={0.7}>
        <Icon
          name={i <= value ? "star" : "starEmpty"}
          size={34}
          color="#F59E0B"
        />
      </TouchableOpacity>
    ))}
  </View>
);

// ─── Avatar ───────────────────────────────────────────────────
const Avatar = ({ initial, color, size = 32 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: color,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: "#FFFFFF",
    }}
  >
    <Text
      style={{
        fontSize: size * 0.38,
        fontFamily: "Ubuntu_700Bold",
        color: "#FFFFFF",
      }}
    >
      {initial}
    </Text>
  </View>
);

// ─── Course Hero ──────────────────────────────────────────────
const CourseHero = ({ label, bg }) => (
  <View style={[s.heroImg, { backgroundColor: bg }]}>
    <Svg width="100%" height="100%" style={{ position: "absolute" }}>
      {[0.2, 0.4, 0.6, 0.8].map((f, i) => (
        <Line
          key={i}
          x1="0"
          y1={`${f * 100}%`}
          x2="100%"
          y2={`${f * 100}%`}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
      ))}
      <Circle cx="80%" cy="30%" r="80" fill="rgba(255,255,255,0.04)" />
      <Circle cx="20%" cy="70%" r="50" fill="rgba(255,255,255,0.04)" />
    </Svg>
    <Text style={s.heroLabel}>{label}</Text>
  </View>
);

// ─── Capacity Bar ─────────────────────────────────────────────
const CapacityBar = ({ enrolled, capacity, C }) => {
  const pct = Math.min(enrolled / capacity, 1);
  const isFull = enrolled >= capacity;
  const isAlmost = pct >= 0.8 && !isFull;
  const barColor = isFull ? "#EF4444" : isAlmost ? "#F59E0B" : "#22C55E";
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Icon name="users" size={14} color={C.textMid} strokeWidth={1.8} />
        <Text
          style={{
            flex: 1,
            fontSize: 13,
            fontFamily: "Ubuntu_500Medium",
            color: C.textMid,
          }}
        >
          {isFull ? "Class Full" : isAlmost ? "Almost Full" : "Spots Available"}
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontFamily: "Ubuntu_700Bold",
            color: barColor,
          }}
        >
          {enrolled}/{capacity}
        </Text>
      </View>
      <View
        style={{
          height: 6,
          backgroundColor: C.border,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${pct * 100}%`,
            height: 6,
            borderRadius: 3,
            backgroundColor: barColor,
          }}
        />
      </View>
    </View>
  );
};

// ─── Mock Data ────────────────────────────────────────────────
const MOCK_COURSES = {
  1: {
    title: "Math 2eme AS science",
    price: "2500DA",
    teacher: "Amanda",
    teacherInitial: "A",
    teacherColor: "#2D6A4F",
    school: "Tuition school",
    bg: "#1a472a",
    label: "Math",
    duration: "12h",
    lessons: 8,
    enrolled: 17,
    capacity: 60,
    description:
      "This course covers all essential topics for 2eme AS science students including algebra, calculus, trigonometry, and statistics. Designed to prepare students for the BAC exam with focused exercises and past exam papers.",
    reviews: [
      {
        id: "r1",
        name: "manal.r",
        initial: "M",
        color: "#6B4EFF",
        rating: 5,
        date: "July 11, 2025",
        text: "Great course! I learned how to solve complex problems with confidence. I feel more prepared for the BAC exam now.",
      },
      {
        id: "r2",
        name: "Houda Y",
        initial: "H",
        color: "#E11D48",
        rating: 4,
        date: "Nov 18, 2025",
        text: "The Math course was helpful overall. I liked the way the instructor explained algebra and statistics. The examples were very clear.",
      },
    ],
  },
  2: {
    title: "Arabic 2eme AS",
    price: "2500DA",
    teacher: "Charlotte",
    teacherInitial: "C",
    teacherColor: "#9B2335",
    school: "Language Institute",
    bg: "#c8a97e",
    label: "Arabic",
    duration: "12h",
    lessons: 8,
    enrolled: 40,
    capacity: 40,
    description:
      "A comprehensive Arabic language course for 2eme AS students. Covers grammar, literature analysis, essay writing, and oral expression with BAC exam preparation.",
    reviews: [
      {
        id: "r1",
        name: "Sara K",
        initial: "S",
        color: "#059669",
        rating: 5,
        date: "Jan 5, 2026",
        text: "Excellent teacher, very patient and explains everything clearly. My grades improved a lot.",
      },
    ],
  },
  3: {
    title: "Physics Waves",
    price: "1800DA",
    teacher: "Lila",
    teacherInitial: "L",
    teacherColor: "#1D3557",
    school: "Science Center",
    bg: "#1D3557",
    label: "Physics",
    duration: "10h",
    lessons: 6,
    enrolled: 52,
    capacity: 60,
    description:
      "Deep dive into wave physics for 2eme AS students. Topics include mechanical waves, electromagnetic waves, optics, and acoustics with exam-focused exercises.",
    reviews: [],
  },
  p1: {
    title: "Front End Web Development",
    price: "$150",
    teacher: "Charlotte",
    teacherInitial: "C",
    teacherColor: "#9B2335",
    school: "Tech Academy",
    bg: "#0f0f1a",
    label: "Web Dev",
    duration: "1h 35m",
    lessons: 17,
    enrolled: 60,
    capacity: 60,
    description:
      "Learn modern front-end development from scratch. Covers HTML, CSS, JavaScript, React, and responsive design. Build complete professional web applications.",
    reviews: [
      {
        id: "r1",
        name: "Yacine B",
        initial: "Y",
        color: "#D97706",
        rating: 5,
        date: "Feb 20, 2026",
        text: "Best web dev course I have taken. Very practical and hands-on. Highly recommend to anyone starting out.",
      },
    ],
  },
  p2: {
    title: "Intro to Design System",
    price: "$75",
    teacher: "Lila",
    teacherInitial: "L",
    teacherColor: "#2D6A4F",
    school: "Design Studio",
    bg: "#2D6A4F",
    label: "Design",
    duration: "1h 35m",
    lessons: 17,
    enrolled: 28,
    capacity: 35,
    description:
      "Learn how to build scalable design systems using Figma and modern design tokens. Covers component libraries, spacing systems, typography scales, and color palettes.",
    reviews: [
      {
        id: "r1",
        name: "Nadia M",
        initial: "N",
        color: "#7C3AED",
        rating: 4,
        date: "Mar 1, 2026",
        text: "Great content, well structured. Would love more advanced topics in future modules.",
      },
    ],
  },
  p3: {
    title: "Advanced Arabic Grammar",
    price: "1200DA",
    teacher: "Omar",
    teacherInitial: "O",
    teacherColor: "#9B2335",
    school: "Language Institute",
    bg: "#9B2335",
    label: "Arabic",
    duration: "2h 10m",
    lessons: 12,
    enrolled: 18,
    capacity: 25,
    description:
      "Advanced Arabic grammar for students who want to master the language. Covers complex sentence structures, classical Arabic, and advanced writing techniques.",
    reviews: [],
  },
};

const DEFAULT_COURSE = {
  title: "UI/UX Design",
  price: "4000DA",
  teacher: "Lila",
  teacherInitial: "L",
  teacherColor: "#1D3557",
  school: "Tuition school",
  bg: "#1D3557",
  label: "Design",
  duration: "1h 15m",
  lessons: 12,
  enrolled: 17,
  capacity: 60,
  description:
    "UI or User Interface is a Process Which displays a result in the form of a view that can be seen by the user. UX or User Experience focuses on understanding user needs, motivations, and behaviors to create intuitive and enjoyable experiences.",
  reviews: [
    {
      id: "r1",
      name: "manal.r",
      initial: "M",
      color: "#6B4EFF",
      rating: 5,
      date: "July 11, 2025",
      text: "Great course! I learned how to create wireframes, improve user flows, and use design tools with confidence.",
    },
    {
      id: "r2",
      name: "Houda Y",
      initial: "H",
      color: "#E11D48",
      rating: 4,
      date: "Nov 18, 2025",
      text: "The UI/UX course was helpful overall. I liked how the instructor explained wireframing and user flow. The examples were very clear.",
    },
  ],
};

// ─── Screen ───────────────────────────────────────────────────
export default function CourseDetailScreen() {
  const router = useRouter();
  const { courseId } = useLocalSearchParams();
  const { C } = useTheme();
  const { isEnrolled, isWaitlisted, enroll, waitlist } = useEnrollment();

  const baseCourse = MOCK_COURSES[courseId] ?? DEFAULT_COURSE;
  const enrolled = isEnrolled(courseId ?? "default");
  const waitlisted = isWaitlisted(courseId ?? "default");

  const [enrolledCount, setEnrolledCount] = useState(baseCourse.enrolled);
  const [reviews, setReviews] = useState(baseCourse.reviews);
  const [descExpanded, setDescExpanded] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState({});
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newReviewText, setNewReviewText] = useState("");

  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  if (!fontsLoaded) return null;

  const capacity = baseCourse.capacity;
  const isFull = enrolledCount >= capacity;
  const isAlmost = enrolledCount / capacity >= 0.8 && !isFull;
  const spotsLeft = capacity - enrolledCount;
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  const toggleReview = (id) =>
    setExpandedReviews((prev) => ({ ...prev, [id]: !prev[id] }));

  // ── Enrollment ────────────────────────────────────────────
  const handleEnroll = () => {
    if (enrolled) {
      Alert.alert(
        "Already Enrolled",
        "You are already enrolled in this course.",
      );
      return;
    }
    if (isFull) {
      Alert.alert(
        "Class is Full",
        "This class has reached its capacity. Would you like to be added to the waitlist?",
        [
          { text: "No thanks", style: "cancel" },
          {
            text: "Join Waitlist",
            onPress: () => {
              waitlist(courseId ?? "default");
              Alert.alert(
                "Added to Waitlist",
                "The school manager has been notified. You will receive a notification if a new session opens.",
              );
            },
          },
        ],
      );
      return;
    }
    Alert.alert(
      "Confirm Enrollment",
      `Enroll in "${baseCourse.title}" for ${baseCourse.price}?\n\n${spotsLeft} spot${spotsLeft !== 1 ? "s" : ""} remaining.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Enroll Now",
          onPress: () => {
            enroll(courseId ?? "default");
            setEnrolledCount((prev) => prev + 1);
            Alert.alert(
              "Enrolled!",
              `You have successfully enrolled in ${baseCourse.title}.`,
            );
          },
        },
      ],
    );
  };

  // ── Review ────────────────────────────────────────────────
  const submitReview = () => {
    if (newRating === 0) {
      Alert.alert(
        "Rating Required",
        "Please select a star rating before submitting.",
      );
      return;
    }
    if (newReviewText.trim().length < 10) {
      Alert.alert("Review Too Short", "Please write at least 10 characters.");
      return;
    }
    const review = {
      id: `r${Date.now()}`,
      name: "You",
      initial: "Y",
      color: C.primary,
      rating: newRating,
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      text: newReviewText.trim(),
    };
    setReviews((prev) => [review, ...prev]);
    setNewRating(0);
    setNewReviewText("");
    setShowReviewModal(false);
  };

  // ── Button state ──────────────────────────────────────────
  const getEnrollButton = () => {
    if (enrolled) return { label: "Enrolled ✓", bg: "#22C55E", opacity: 1 };
    if (waitlisted) return { label: "On Waitlist", bg: "#F59E0B", opacity: 1 };
    if (isFull)
      return {
        label: "Class Full — Join Waitlist",
        bg: C.primary,
        opacity: 0.45,
      };
    return { label: "Enroll Now", bg: C.primary, opacity: 1 };
  };

  const enrollBtn = getEnrollButton();
  const avatarColors = ["#6B4EFF", "#E11D48", "#059669", "#D97706", "#1D3557"];

  return (
    <SafeAreaView
      style={[s.screen, { backgroundColor: C.white }]}
      edges={["top"]}
    >
      {/* ── Header ── */}
      <View
        style={[
          s.header,
          { backgroundColor: C.white, borderBottomColor: C.border },
        ]}
      >
        <TouchableOpacity
          style={[s.backBtn, { backgroundColor: C.bg }]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Icon name="back" size={20} color={C.text} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={[s.headerTitle, { color: C.text }]}>Course Details</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* ── Joined row ── */}
        <View style={s.joinedRow}>
          <View style={s.avatarStack}>
            {avatarColors.slice(0, 3).map((col, i) => (
              <View
                key={i}
                style={[
                  s.stackedAvatar,
                  {
                    marginLeft: i === 0 ? 0 : -10,
                    zIndex: 5 - i,
                    backgroundColor: col,
                  },
                ]}
              >
                <Text style={s.stackedAvatarTxt}>
                  {String.fromCharCode(65 + i)}
                </Text>
              </View>
            ))}
            <View
              style={[
                s.stackedAvatar,
                { marginLeft: -10, backgroundColor: C.textSub },
              ]}
            >
              <Text style={s.stackedAvatarTxt}>+</Text>
            </View>
          </View>
          <Text style={[s.joinedTxt, { color: C.textMid }]}>
            +{enrolledCount} people joined the class
          </Text>
          <View
            style={[
              s.capacityBadge,
              { backgroundColor: isFull ? "#FEF2F2" : C.bg },
            ]}
          >
            <Text
              style={[s.capacityTxt, { color: isFull ? "#EF4444" : C.text }]}
            >
              {enrolledCount}/{capacity}
            </Text>
          </View>
        </View>

        {/* ── Hero ── */}
        <View style={s.heroWrap}>
          <CourseHero label={baseCourse.label} bg={baseCourse.bg} />
          <View style={s.heroPill}>
            <Icon name="clock" size={13} color="#FFFFFF" strokeWidth={2} />
            <Text style={s.heroPillTxt}>
              {baseCourse.duration} • {baseCourse.lessons} Lesson
            </Text>
          </View>
          {isFull && (
            <View style={s.fullBadge}>
              <Icon name="lock" size={12} color="#FFFFFF" strokeWidth={2} />
              <Text style={s.fullBadgeTxt}>Full</Text>
            </View>
          )}
        </View>

        {/* ── Title + Price ── */}
        <View style={s.section}>
          <View style={s.titleRow}>
            <Text style={[s.courseTitle, { color: C.text }]}>
              {baseCourse.title}
            </Text>
            <Text style={[s.coursePrice, { color: C.primary }]}>
              {baseCourse.price}
            </Text>
          </View>

          <View style={s.metaRow}>
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
              onPress={() =>
                router.push(
                  `/student/teacher/${baseCourse.teacher.toLowerCase()}`,
                )
              }
              activeOpacity={0.7}
            >
              <Avatar
                initial={baseCourse.teacherInitial}
                color={baseCourse.teacherColor}
                size={28}
              />
              <Text style={[s.teacherName, { color: C.text }]}>
                {baseCourse.teacher}
              </Text>
            </TouchableOpacity>
            <View style={[s.dot, { backgroundColor: C.textSub }]} />
            <Icon name="school" size={15} color={C.textMid} strokeWidth={1.8} />
            <TouchableOpacity
              onPress={() =>
                router.push(
                  `/student/school/${baseCourse.school.toLowerCase().replace(/ /g, "-")}`,
                )
              }
            >
              <Text style={[s.schoolName, { color: C.textMid }]}>
                {baseCourse.school}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={s.ratingRow}>
            <StarRow rating={parseFloat(avgRating)} size={14} color="#F59E0B" />
            <Text style={[s.ratingTxt, { color: C.textMid }]}>
              {avgRating} ({reviews.length} review
              {reviews.length !== 1 ? "s" : ""})
            </Text>
          </View>
        </View>

        <View style={[s.divider, { backgroundColor: C.bg }]} />

        {/* ── Capacity Bar ── */}
        <View style={s.section}>
          <CapacityBar enrolled={enrolledCount} capacity={capacity} C={C} />

          {isFull && !waitlisted && (
            <View
              style={[
                s.statusBanner,
                { backgroundColor: "#FEF2F2", borderColor: "#FECACA" },
              ]}
            >
              <Icon name="bell" size={14} color="#EF4444" strokeWidth={2} />
              <Text style={[s.statusBannerTxt, { color: "#991B1B" }]}>
                This class is full. You can join the waitlist — the manager will
                be notified and may open a new session.
              </Text>
            </View>
          )}
          {isAlmost && (
            <View
              style={[
                s.statusBanner,
                { backgroundColor: "#FFFBEB", borderColor: "#FDE68A" },
              ]}
            >
              <Icon name="bell" size={14} color="#F59E0B" strokeWidth={2} />
              <Text style={[s.statusBannerTxt, { color: "#92400E" }]}>
                Only {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} left! Enroll
                soon.
              </Text>
            </View>
          )}
          {waitlisted && (
            <View
              style={[
                s.statusBanner,
                { backgroundColor: "#FFFBEB", borderColor: "#FDE68A" },
              ]}
            >
              <Icon name="bell" size={14} color="#F59E0B" strokeWidth={2} />
              <Text style={[s.statusBannerTxt, { color: "#92400E" }]}>
                You are on the waitlist. The manager has been notified.
              </Text>
            </View>
          )}
        </View>

        <View style={[s.divider, { backgroundColor: C.bg }]} />

        {/* ── Description ── */}
        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: C.text }]}>Descriptions</Text>
          <Text
            style={[s.descTxt, { color: C.textMid }]}
            numberOfLines={descExpanded ? undefined : 3}
          >
            {baseCourse.description}
          </Text>
          <TouchableOpacity
            onPress={() => setDescExpanded(!descExpanded)}
            activeOpacity={0.7}
          >
            <Text style={[s.readMore, { color: C.primary }]}>
              {descExpanded ? "Show Less" : "Read More"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[s.divider, { backgroundColor: C.bg }]} />

        {/* ── Reviews ── */}
        <View style={s.section}>
          <View style={s.reviewsHeader}>
            <Text style={[s.sectionTitle, { color: C.text }]}>Reviews</Text>
            <TouchableOpacity
              style={[s.writeReviewBtn, { backgroundColor: C.primaryLight }]}
              onPress={() => setShowReviewModal(true)}
              activeOpacity={0.8}
            >
              <Icon name="edit" size={14} color={C.primary} strokeWidth={2} />
              <Text style={[s.writeReviewTxt, { color: C.primary }]}>
                Write a review
              </Text>
            </TouchableOpacity>
          </View>

          {reviews.map((review) => {
            const isExpanded = expandedReviews[review.id];
            return (
              <View
                key={review.id}
                style={[s.reviewCard, { backgroundColor: C.bg }]}
              >
                <View style={s.reviewTop}>
                  <Avatar
                    initial={review.initial}
                    color={review.color}
                    size={36}
                  />
                  <View style={{ flex: 1, gap: 2 }}>
                    <View style={s.reviewNameRow}>
                      <Text style={[s.reviewerName, { color: C.text }]}>
                        {review.name}
                      </Text>
                      <StarRow
                        rating={review.rating}
                        size={12}
                        color="#F59E0B"
                      />
                      <Text style={[s.reviewRatingNum, { color: C.textMid }]}>
                        {review.rating}.0
                      </Text>
                    </View>
                    <Text style={[s.reviewDate, { color: C.textSub }]}>
                      {review.date}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[s.reviewTxt, { color: C.textMid }]}
                  numberOfLines={isExpanded ? undefined : 3}
                >
                  {review.text}
                </Text>
                {review.text.length > 100 && (
                  <TouchableOpacity
                    onPress={() => toggleReview(review.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={[s.readMore, { color: C.primary }]}>
                      {isExpanded ? "Show Less" : "Read More"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}

          {reviews.length === 0 && (
            <View style={s.noReviewsBox}>
              <Text style={[s.noReviewsTxt, { color: C.textMid }]}>
                No reviews yet
              </Text>
              <Text style={[s.noReviewsSub, { color: C.textSub }]}>
                Be the first to share your experience
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* ── Enroll Bar ── */}
      <View
        style={[
          s.enrollBar,
          { backgroundColor: C.white, borderTopColor: C.border },
        ]}
      >
        <TouchableOpacity
          style={[
            s.enrollBtn,
            { backgroundColor: enrollBtn.bg, opacity: enrollBtn.opacity },
          ]}
          onPress={handleEnroll}
          activeOpacity={0.88}
        >
          <Text style={s.enrollTxt}>{enrollBtn.label}</Text>
        </TouchableOpacity>
      </View>

      {/* ── Write Review Modal ── */}
      <Modal visible={showReviewModal} animationType="slide" transparent>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <Pressable
            style={s.modalOverlay}
            onPress={() => setShowReviewModal(false)}
          >
            <Pressable
              style={[s.modalSheet, { backgroundColor: C.white }]}
              onPress={() => {}}
            >
              <View style={[s.modalHandle, { backgroundColor: C.border }]} />
              <View style={s.modalHeader}>
                <Text style={[s.modalTitle, { color: C.text }]}>
                  Write a Review
                </Text>
                <TouchableOpacity
                  onPress={() => setShowReviewModal(false)}
                  activeOpacity={0.7}
                >
                  <Icon
                    name="close"
                    size={20}
                    color={C.textMid}
                    strokeWidth={2}
                  />
                </TouchableOpacity>
              </View>
              <Text style={[s.modalLabel, { color: C.textMid }]}>
                Your Rating
              </Text>
              <StarPicker value={newRating} onChange={setNewRating} />
              <Text style={[s.modalLabel, { color: C.textMid, marginTop: 20 }]}>
                Your Review
              </Text>
              <TextInput
                style={[
                  s.reviewInput,
                  {
                    backgroundColor: C.bg,
                    color: C.text,
                    borderColor: C.border,
                  },
                ]}
                placeholder="Share your experience with this course..."
                placeholderTextColor={C.textSub}
                multiline
                numberOfLines={5}
                value={newReviewText}
                onChangeText={setNewReviewText}
                textAlignVertical="top"
              />
              <TouchableOpacity
                style={[s.submitBtn, { backgroundColor: C.primary }]}
                onPress={submitReview}
                activeOpacity={0.88}
              >
                <Text style={s.submitTxt}>Submit Review</Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

// ─── Styles — NO theme colors here, only hardcoded values ─────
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
  headerTitle: { fontSize: 16, fontFamily: "Ubuntu_700Bold" },

  joinedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatarStack: { flexDirection: "row" },
  stackedAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  stackedAvatarTxt: {
    fontSize: 11,
    fontFamily: "Ubuntu_700Bold",
    color: "#FFFFFF",
  },
  joinedTxt: { flex: 1, fontSize: 12, fontFamily: "Ubuntu_400Regular" },
  capacityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  capacityTxt: { fontSize: 13, fontFamily: "Ubuntu_700Bold" },

  heroWrap: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
  },
  heroImg: {
    width: "100%",
    height: 200,
    alignItems: "center",
    justifyContent: "center",
  },
  heroLabel: {
    fontSize: 36,
    fontFamily: "Ubuntu_700Bold",
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 2,
  },
  heroPill: {
    position: "absolute",
    bottom: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  heroPillTxt: {
    fontSize: 12,
    fontFamily: "Ubuntu_500Medium",
    color: "#FFFFFF",
  },
  fullBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EF4444",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  fullBadgeTxt: {
    fontSize: 11,
    fontFamily: "Ubuntu_700Bold",
    color: "#FFFFFF",
  },

  section: { paddingHorizontal: 16, paddingVertical: 14 },
  divider: { height: 8 },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Ubuntu_700Bold",
    marginBottom: 10,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 22,
    fontFamily: "Ubuntu_700Bold",
    flex: 1,
    marginRight: 10,
  },
  coursePrice: { fontSize: 16, fontFamily: "Ubuntu_700Bold" },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  teacherName: { fontSize: 13, fontFamily: "Ubuntu_500Medium" },
  dot: { width: 4, height: 4, borderRadius: 2 },
  schoolName: { fontSize: 13, fontFamily: "Ubuntu_400Regular" },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  ratingTxt: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },

  statusBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  statusBannerTxt: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Ubuntu_400Regular",
    lineHeight: 18,
  },

  descTxt: { fontSize: 14, fontFamily: "Ubuntu_400Regular", lineHeight: 22 },
  readMore: { fontSize: 13, fontFamily: "Ubuntu_500Medium", marginTop: 4 },

  reviewsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  writeReviewBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  writeReviewTxt: { fontSize: 12, fontFamily: "Ubuntu_500Medium" },
  reviewCard: { borderRadius: 14, padding: 14, marginBottom: 12, gap: 8 },
  reviewTop: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  reviewNameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  reviewerName: { fontSize: 13, fontFamily: "Ubuntu_700Bold" },
  reviewRatingNum: { fontSize: 12, fontFamily: "Ubuntu_500Medium" },
  reviewDate: { fontSize: 11, fontFamily: "Ubuntu_400Regular" },
  reviewTxt: { fontSize: 13, fontFamily: "Ubuntu_400Regular", lineHeight: 20 },
  noReviewsBox: { alignItems: "center", paddingVertical: 24, gap: 6 },
  noReviewsTxt: { fontSize: 15, fontFamily: "Ubuntu_700Bold" },
  noReviewsSub: { fontSize: 13, fontFamily: "Ubuntu_400Regular" },

  enrollBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === "ios" ? 28 : 14,
    borderTopWidth: 1,
  },
  enrollBtn: { borderRadius: 16, paddingVertical: 16, alignItems: "center" },
  enrollTxt: { fontSize: 16, fontFamily: "Ubuntu_700Bold", color: "#FFFFFF" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 40 : 24,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 18, fontFamily: "Ubuntu_700Bold" },
  modalLabel: {
    fontSize: 13,
    fontFamily: "Ubuntu_500Medium",
    marginBottom: 10,
  },
  reviewInput: {
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    fontFamily: "Ubuntu_400Regular",
    minHeight: 120,
    marginBottom: 20,
    borderWidth: 1,
  },
  submitBtn: { borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  submitTxt: { fontSize: 15, fontFamily: "Ubuntu_700Bold", color: "#FFFFFF" },
});
