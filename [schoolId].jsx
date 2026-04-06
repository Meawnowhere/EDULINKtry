import {
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
    useFonts,
} from "@expo-google-fonts/ubuntu";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path, Polygon } from "react-native-svg";
import { useTheme } from "../../context/ThemeContext";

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
    chevronRight: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M9 18l6-6-6-6" />
      </Svg>
    ),
    mapPin: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <Circle {...p} cx="12" cy="10" r="3" />
      </Svg>
    ),
    phone: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
        />
      </Svg>
    ),
    globe: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...p} cx="12" cy="12" r="10" />
        <Path {...p} d="M2 12h20" />
        <Path
          {...p}
          d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        />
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
    navigate: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M3 11l19-9-9 19-2-8-8-2z" />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Star Row ─────────────────────────────────────────────────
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

// ─── Mock School Data ─────────────────────────────────────────
const SCHOOLS = {
  tuition: {
    id: "tuition",
    name: "Tuition",
    type: "school",
    logo: "🎓",
    logoColor: "#1D3557",
    rating: 4.2,
    ratingCount: 173,
    reviewCount: 134,
    address: "12 Rue Didouche Mourad, Algiers",
    phone: "+213 21 XX XX XX",
    website: "www.tuition.dz",
    bio: "Tuition is a modern educational platform that offers quality learning, skilled teachers and a supportive environment for students preparing for the BAC exam and beyond.",
    // Real coordinates — Algiers center
    latitude: 36.7538,
    longitude: 3.0588,
    courses: [
      {
        id: "p1",
        title: "Frond End Web Development",
        teacher: "Charlotte",
        ti: "C",
        tc: "#9B2335",
        price: "$150",
        duration: "1h 35m",
        lessons: 17,
        bg: "#0f0f1a",
        label: "Web",
      },
      {
        id: "p2",
        title: "Intro to Design System",
        teacher: "Lila",
        ti: "L",
        tc: "#2D6A4F",
        price: "$75",
        duration: "1h 35m",
        lessons: 17,
        bg: "#2D6A4F",
        label: "DSN",
      },
    ],
  },
  "science-center": {
    id: "science-center",
    name: "Science Center",
    type: "school",
    logo: "🔬",
    logoColor: "#1D3557",
    rating: 4.6,
    ratingCount: 98,
    reviewCount: 80,
    address: "45 Boulevard Krim Belkacem, Algiers",
    phone: "+213 21 YY YY YY",
    website: "www.sciencecenter.dz",
    bio: "A dedicated science preparation center for 2eme AS students, focused on Physics, Chemistry and Mathematics with experienced teachers.",
    latitude: 36.7672,
    longitude: 3.0534,
    courses: [
      {
        id: "3",
        title: "Physics Waves",
        teacher: "Lila",
        ti: "L",
        tc: "#1D3557",
        price: "1800DA",
        duration: "10h",
        lessons: 6,
        bg: "#1D3557",
        label: "PHY",
      },
      {
        id: "1",
        title: "Math 2eme AS science",
        teacher: "Amanda",
        ti: "A",
        tc: "#2D6A4F",
        price: "2500DA",
        duration: "12h",
        lessons: 8,
        bg: "#1a472a",
        label: "Math",
      },
    ],
  },
  "language-institute": {
    id: "language-institute",
    name: "Language Institute",
    type: "school",
    logo: "📖",
    logoColor: "#9B2335",
    rating: 4.4,
    ratingCount: 210,
    reviewCount: 190,
    address: "8 Rue Ben M'hidi, Oran",
    phone: "+213 41 ZZ ZZ ZZ",
    website: "www.langinstitute.dz",
    bio: "Specializing in Arabic and French language courses for all levels. Our teachers bring decades of experience in language instruction and BAC preparation.",
    latitude: 35.6969,
    longitude: -0.6331,
    courses: [
      {
        id: "2",
        title: "Arabic 2eme AS",
        teacher: "Charlotte",
        ti: "C",
        tc: "#9B2335",
        price: "2500DA",
        duration: "12h",
        lessons: 8,
        bg: "#c8a97e",
        label: "AR",
      },
      {
        id: "p3",
        title: "Advanced Arabic Grammar",
        teacher: "Omar",
        ti: "O",
        tc: "#9B2335",
        price: "1200DA",
        duration: "2h 10m",
        lessons: 12,
        bg: "#9B2335",
        label: "AR",
      },
    ],
  },
};

const DEFAULT_SCHOOL = SCHOOLS["tuition"];

// ─── Course Thumb ─────────────────────────────────────────────
const CourseThumb = ({ bg, label, size = 68 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderRadius: 10,
      backgroundColor: bg,
      alignItems: "center",
      justifyContent: "center",
    }}
  >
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

// ─── Screen ───────────────────────────────────────────────────
export default function SchoolProfileScreen() {
  const router = useRouter();
  const { C } = useTheme();
  const { schoolId } = useLocalSearchParams();
  const school = SCHOOLS[schoolId?.toLowerCase()] ?? DEFAULT_SCHOOL;

  const [bioExpanded, setBioExpanded] = useState(false);

  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  if (!fontsLoaded) return null;

  const openMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${school.latitude},${school.longitude}`;
    Linking.openURL(url);
  };

  return (
    <SafeAreaView
      style={[s.screen, { backgroundColor: C.white }]}
      edges={["top"]}
    >
      {/* Back */}
      <View style={s.topBar}>
        <TouchableOpacity
          style={[s.backBtn, { backgroundColor: C.bg }]}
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
        <View style={s.profileHeader}>
          {/* Logo circle */}
          <View
            style={[
              s.logoCircle,
              { backgroundColor: school.logoColor, borderColor: C.white },
            ]}
          >
            <Text style={s.logoEmoji}>{school.logo}</Text>
          </View>

          <View style={s.nameRow}>
            <Text style={[s.schoolName, { color: C.text }]}>{school.name}</Text>
            <View style={[s.typeBadge, { borderColor: C.border }]}>
              <Text style={[s.typeTxt, { color: C.textMid }]}>
                {school.type}
              </Text>
            </View>
          </View>

          <View style={s.ratingRow}>
            <StarRow rating={school.rating} size={16} color="#F59E0B" />
            <Text style={[s.ratingNum, { color: C.text }]}>
              {school.rating}
            </Text>
            <Text style={[s.ratingMeta, { color: C.textSub }]}>
              · {school.ratingCount} ratings · {school.reviewCount} reviews
            </Text>
          </View>
        </View>

        {/* ── Description Tab ── */}
        <View style={[s.tabRow, { borderBottomColor: C.border }]}>
          <View style={[s.tabActive, { borderBottomColor: C.text }]}>
            <Text style={[s.tabActiveTxt, { color: C.text }]}>
              Descriptions
            </Text>
          </View>
        </View>

        <View style={s.bioSection}>
          <Text
            style={[s.bioTxt, { color: C.textMid }]}
            numberOfLines={bioExpanded ? undefined : 3}
          >
            {school.bio}
          </Text>
          <TouchableOpacity
            onPress={() => setBioExpanded(!bioExpanded)}
            activeOpacity={0.7}
          >
            <Text style={[s.readMore, { color: C.primary }]}>
              {bioExpanded ? "...show less" : "...read more"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Contact Info ── */}
        <View style={[s.infoCard, { backgroundColor: C.bg }]}>
          {[
            { icon: "mapPin", text: school.address },
            {
              icon: "phone",
              text: school.phone,
              onPress: () => Linking.openURL(`tel:${school.phone}`),
            },
            {
              icon: "globe",
              text: school.website,
              onPress: () => Linking.openURL(`https://${school.website}`),
            },
          ].map((item, i) => (
            <TouchableOpacity
              key={i}
              style={s.infoRow}
              onPress={item.onPress}
              activeOpacity={item.onPress ? 0.7 : 1}
            >
              <Icon
                name={item.icon}
                size={16}
                color={C.primary}
                strokeWidth={1.8}
              />
              <Text
                style={[
                  s.infoTxt,
                  { color: C.textMid },
                  item.onPress && { color: C.primary },
                ]}
                numberOfLines={1}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Map ── */}
        <View style={s.mapSection}>
          <View style={s.mapHeaderRow}>
            <Text style={[s.mapTitle, { color: C.text }]}>Find in Map</Text>
            <TouchableOpacity
              onPress={openMaps}
              activeOpacity={0.7}
              style={[s.directionsBtn, { backgroundColor: C.primaryLight }]}
            >
              <Icon
                name="navigate"
                size={13}
                color={C.primary}
                strokeWidth={2}
              />
              <Text style={[s.directionsTxt, { color: C.primary }]}>
                Directions
              </Text>
            </TouchableOpacity>
          </View>

          <View style={[s.mapWrap, { borderColor: C.border }]}>
            <MapView
              style={s.map}
              initialRegion={{
                latitude: school.latitude,
                longitude: school.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
              scrollEnabled={true}
              zoomEnabled={true}
              pitchEnabled={false}
              rotateEnabled={false}
            >
              <Marker
                coordinate={{
                  latitude: school.latitude,
                  longitude: school.longitude,
                }}
                title={school.name}
                description={school.address}
              />
            </MapView>
          </View>
        </View>

        <View style={[s.divider, { backgroundColor: C.bg }]} />

        {/* ── Offered Courses ── */}
        <View style={s.section}>
          <View style={s.sectionHead}>
            <Text style={[s.sectionTitle, { color: C.text }]}>
              Offered Courses
            </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={[s.seeAll, { color: C.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>

          {school.courses.map((course) => (
            <TouchableOpacity
              key={course.id}
              style={[s.courseRow, { backgroundColor: C.white }]}
              onPress={() => router.push(`/student/course/${course.id}`)}
              activeOpacity={0.88}
            >
              <CourseThumb bg={course.bg} label={course.label} size={68} />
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
                  <View style={[s.miniAvatar, { backgroundColor: course.tc }]}>
                    <Text style={s.miniAvatarTxt}>{course.ti}</Text>
                  </View>
                  <Text style={[s.courseMeta, { color: C.textMid }]}>
                    {course.teacher}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 4,
                  }}
                >
                  <Text style={[s.courseDuration, { color: C.textSub }]}>
                    {course.duration} • {course.lessons} Lesson
                  </Text>
                  <Text style={[s.coursePrice, { color: C.primary }]}>
                    {course.price}
                  </Text>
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
const s = StyleSheet.create({
  screen: { flex: 1 },
  topBar: { paddingHorizontal: 16, paddingVertical: 10 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  profileHeader: {
    alignItems: "center",
    paddingTop: 4,
    paddingBottom: 20,
    gap: 10,
  },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },
  logoEmoji: { fontSize: 38 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  schoolName: { fontSize: 24, fontFamily: "Ubuntu_700Bold" },
  typeBadge: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  typeTxt: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  ratingNum: { fontSize: 14, fontFamily: "Ubuntu_700Bold" },
  ratingMeta: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },

  tabRow: { flexDirection: "row", borderBottomWidth: 1, paddingHorizontal: 20 },
  tabActive: { paddingBottom: 10, paddingHorizontal: 4, borderBottomWidth: 2 },
  tabActiveTxt: { fontSize: 15, fontFamily: "Ubuntu_700Bold" },

  bioSection: { paddingHorizontal: 20, paddingVertical: 16 },
  bioTxt: { fontSize: 14, fontFamily: "Ubuntu_400Regular", lineHeight: 22 },
  readMore: { fontSize: 13, fontFamily: "Ubuntu_500Medium", marginTop: 2 },

  infoCard: {
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    marginBottom: 4,
  },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  infoTxt: { fontSize: 13, fontFamily: "Ubuntu_400Regular", flex: 1 },

  mapSection: { paddingHorizontal: 16, paddingVertical: 14 },
  mapHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  mapTitle: { fontSize: 16, fontFamily: "Ubuntu_700Bold" },
  directionsBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  directionsTxt: { fontSize: 12, fontFamily: "Ubuntu_500Medium" },
  mapWrap: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    height: 200,
  },
  map: { width: "100%", height: "100%" },

  divider: { height: 8 },
  section: { paddingHorizontal: 16, paddingVertical: 14 },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontFamily: "Ubuntu_700Bold" },
  seeAll: { fontSize: 13, fontFamily: "Ubuntu_500Medium" },

  courseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 14,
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
  courseMeta: { fontSize: 12, fontFamily: "Ubuntu_400Regular" },
  courseDuration: { fontSize: 11, fontFamily: "Ubuntu_400Regular" },
  coursePrice: { fontSize: 14, fontFamily: "Ubuntu_700Bold" },
});
