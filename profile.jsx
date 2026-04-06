import {
  Ubuntu_400Regular,
  Ubuntu_500Medium,
  Ubuntu_700Bold,
  useFonts,
} from "@expo-google-fonts/ubuntu";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
  Circle,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
} from "react-native-svg";
import { useTheme } from "../context/ThemeContext";
// ─── Theme colors ─────────────────────────────────────────────
const LIGHT = {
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

const DARK = {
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
    user: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <Circle {...p} cx="12" cy="7" r="4" />
      </Svg>
    ),
    lock: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect {...p} x="3" y="11" width="18" height="11" rx="2" />
        <Path {...p} d="M7 11V7a5 5 0 0 1 10 0v4" />
      </Svg>
    ),
    bell: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <Path {...p} d="M13.73 21a2 2 0 0 1-3.46 0" />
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
    info: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...p} cx="12" cy="12" r="10" />
        <Path {...p} d="M12 16v-4" />
        <Path {...p} d="M12 8h.01" />
      </Svg>
    ),
    moon: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </Svg>
    ),
    sun: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Circle {...p} cx="12" cy="12" r="5" />
        <Line {...p} x1="12" y1="1" x2="12" y2="3" />
        <Line {...p} x1="12" y1="21" x2="12" y2="23" />
        <Line {...p} x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <Line {...p} x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <Line {...p} x1="1" y1="12" x2="3" y2="12" />
        <Line {...p} x1="21" y1="12" x2="23" y2="12" />
        <Line {...p} x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <Line {...p} x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </Svg>
    ),
    chat: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        />
      </Svg>
    ),
    logout: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <Polyline {...p} points="16 17 21 12 16 7" />
        <Line {...p} x1="21" y1="12" x2="9" y2="12" />
      </Svg>
    ),
    trash: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polyline {...p} points="3 6 5 6 21 6" />
        <Path {...p} d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <Path
          {...p}
          d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
        />
      </Svg>
    ),
    chevronRight: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M9 18l6-6-6-6" />
      </Svg>
    ),
    chevronLeft: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M15 18l-6-6 6-6" />
      </Svg>
    ),
    eye: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path {...p} d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <Circle {...p} cx="12" cy="12" r="3" />
      </Svg>
    ),
    eyeOff: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"
        />
        <Line {...p} x1="1" y1="1" x2="23" y2="23" />
      </Svg>
    ),
    check: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Polyline {...p} points="20 6 9 17 4 12" />
      </Svg>
    ),
    camera: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          {...p}
          d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
        />
        <Circle {...p} cx="12" cy="13" r="4" />
      </Svg>
    ),
    monitor: (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Rect {...p} x="2" y="3" width="20" height="14" rx="2" />
        <Line {...p} x1="8" y1="21" x2="16" y2="21" />
        <Line {...p} x1="12" y1="17" x2="12" y2="21" />
      </Svg>
    ),
  };
  return map[name] ?? null;
};

// ─── Star Rating ──────────────────────────────────────────────
const StarRating = ({ rating, C }) => (
  <View
    style={{ flexDirection: "row", alignItems: "center", gap: 2, marginTop: 2 }}
  >
    {[1, 2, 3, 4, 5].map((s) => (
      <Svg key={s} width={13} height={13} viewBox="0 0 24 24">
        <Polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill={s <= Math.round(rating) ? C.yellow : C.border}
          stroke={s <= Math.round(rating) ? C.yellow : C.border}
          strokeWidth="1"
        />
      </Svg>
    ))}
    <Text style={{ fontSize: 12, color: C.textSub, marginLeft: 3 }}>
      {rating}
    </Text>
  </View>
);

// ─── Reusable components (all receive C for theming) ──────────
const BackHeader = ({ title, onBack, C }) => (
  <View
    style={[
      sh.backHeader,
      { backgroundColor: C.card, borderBottomColor: C.border },
    ]}
  >
    <TouchableOpacity
      onPress={onBack}
      style={[sh.backBtn, { backgroundColor: C.bg }]}
    >
      <Icon name="chevronLeft" size={22} color={C.text} />
    </TouchableOpacity>
    <Text style={[sh.backHeaderTitle, { color: C.text }]}>{title}</Text>
    <View style={{ width: 36 }} />
  </View>
);

const MenuRow = ({ iconName, label, value, onPress, danger, last, C }) => (
  <>
    <TouchableOpacity style={sh.menuRow} onPress={onPress} activeOpacity={0.6}>
      <View style={sh.menuIconWrap}>
        <Icon
          name={iconName}
          size={18}
          color={danger ? C.danger : C.text}
          strokeWidth={1.6}
        />
      </View>
      <Text style={[sh.menuLabel, { color: danger ? C.danger : C.text }]}>
        {label}
      </Text>
      <View style={sh.menuRight}>
        {value ? (
          <Text style={[sh.menuValue, { color: C.textSub }]}>{value}</Text>
        ) : null}
        <Icon
          name="chevronRight"
          size={16}
          color={danger ? C.danger : C.textSub}
          strokeWidth={1.6}
        />
      </View>
    </TouchableOpacity>
    {!last && <View style={[sh.menuDivider, { backgroundColor: C.divider }]} />}
  </>
);

const Input = ({
  label,
  value,
  onChange,
  placeholder,
  keyboard,
  secure,
  rightIcon,
  onRightPress,
  error,
  C,
}) => (
  <View style={{ marginBottom: 16 }}>
    {label ? (
      <Text style={[sh.inputLabel, { color: C.textSub }]}>{label}</Text>
    ) : null}
    <View
      style={[
        sh.inputWrap,
        {
          backgroundColor: C.inputBg,
          borderColor: error ? C.danger : C.inputBorder,
        },
      ]}
    >
      <TextInput
        style={[sh.inputText, { color: C.text }]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={C.textSub}
        keyboardType={keyboard || "default"}
        secureTextEntry={!!secure}
        autoCapitalize="none"
      />
      {rightIcon && (
        <TouchableOpacity onPress={onRightPress} style={{ padding: 4 }}>
          <Icon name={rightIcon} size={19} color={C.textSub} />
        </TouchableOpacity>
      )}
    </View>
    {error ? (
      <Text style={[sh.errorText, { color: C.danger }]}>{error}</Text>
    ) : null}
  </View>
);

const PrimaryBtn = ({ label, onPress, done, C }) => (
  <TouchableOpacity
    style={[sh.primaryBtn, { backgroundColor: done ? C.success : C.primary }]}
    onPress={onPress}
    activeOpacity={0.85}
  >
    {done ? (
      <>
        <Icon name="check" size={18} color="#fff" />
        <Text style={[sh.primaryBtnText, { marginLeft: 6 }]}>Saved!</Text>
      </>
    ) : (
      <Text style={sh.primaryBtnText}>{label}</Text>
    )}
  </TouchableOpacity>
);

// ═══════════════════════════════════════════
//  SUB-SCREENS
// ═══════════════════════════════════════════

const ManageProfileScreen = ({ onBack, avatar, onAvatarChange, C }) => {
  const [name, setName] = useState("Fatima benm");
  const [email, setEmail] = useState("fatima@example.com");
  const [phone, setPhone] = useState("+213 XXX XX XX");
  const [done, setDone] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Allow photo access to change your profile picture.",
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) onAvatarChange(result.assets[0].uri);
  };

  return (
    <SafeAreaView
      style={[sh.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <BackHeader title="Manage Profile" onBack={onBack} C={C} />
      <ScrollView contentContainerStyle={sh.scrollPad}>
        <View style={sh.avatarSection}>
          <TouchableOpacity onPress={pickImage} activeOpacity={0.85}>
            <View style={[sh.avatarLarge, { backgroundColor: "#C9B99A" }]}>
              {avatar ? (
                <Image source={{ uri: avatar }} style={sh.avatarLargeImg} />
              ) : (
                <Text style={sh.avatarInitialLarge}>F</Text>
              )}
            </View>
            <View style={[sh.cameraOverlay, { backgroundColor: C.primary }]}>
              <Icon name="camera" size={15} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={[sh.avatarHint, { color: C.textSub }]}>
            Tap to change photo
          </Text>
        </View>
        <Input
          label="Full Name"
          value={name}
          onChange={setName}
          placeholder="Your full name"
          C={C}
        />
        <Input
          label="Email"
          value={email}
          onChange={setEmail}
          placeholder="Your email"
          keyboard="email-address"
          C={C}
        />
        <Input
          label="Phone Number"
          value={phone}
          onChange={setPhone}
          placeholder="Your phone"
          keyboard="phone-pad"
          C={C}
        />
        <PrimaryBtn
          label="Save Changes"
          onPress={() => {
            setDone(true);
            setTimeout(() => setDone(false), 2000);
          }}
          done={done}
          C={C}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const PasswordScreen = ({ onBack, C }) => {
  const [cur, setCur] = useState("");
  const [nw, setNw] = useState("");
  const [cf, setCf] = useState("");
  const [show, setShow] = useState({ cur: false, nw: false, cf: false });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const t = (k) => setShow((s) => ({ ...s, [k]: !s[k] }));
  const validate = () => {
    const e = {};
    if (!cur) e.cur = "Please enter your current password";
    if (!nw) e.nw = "Please enter a new password";
    else if (nw.length < 6) e.nw = "At least 6 characters";
    if (!cf) e.cf = "Please confirm your new password";
    else if (nw !== cf) e.cf = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const save = () => {
    if (!validate()) return;
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setCur("");
      setNw("");
      setCf("");
      setErrors({});
    }, 2000);
  };
  return (
    <SafeAreaView
      style={[sh.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <BackHeader title="Password & Security" onBack={onBack} C={C} />
      <ScrollView contentContainerStyle={sh.scrollPad}>
        <Input
          label="Current Password"
          value={cur}
          onChange={(v) => {
            setCur(v);
            setErrors((e) => ({ ...e, cur: "" }));
          }}
          placeholder="••••••••"
          secure={!show.cur}
          rightIcon={show.cur ? "eyeOff" : "eye"}
          onRightPress={() => t("cur")}
          error={errors.cur}
          C={C}
        />
        <Input
          label="New Password"
          value={nw}
          onChange={(v) => {
            setNw(v);
            setErrors((e) => ({ ...e, nw: "" }));
          }}
          placeholder="••••••••"
          secure={!show.nw}
          rightIcon={show.nw ? "eyeOff" : "eye"}
          onRightPress={() => t("nw")}
          error={errors.nw}
          C={C}
        />
        <Input
          label="Confirm Password"
          value={cf}
          onChange={(v) => {
            setCf(v);
            setErrors((e) => ({ ...e, cf: "" }));
          }}
          placeholder="••••••••"
          secure={!show.cf}
          rightIcon={show.cf ? "eyeOff" : "eye"}
          onRightPress={() => t("cf")}
          error={errors.cf}
          C={C}
        />
        <View style={{ marginTop: 8 }}>
          <PrimaryBtn
            label="Update Password"
            onPress={save}
            done={done}
            C={C}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const NotificationsScreen = ({ onBack, C }) => {
  const [vals, setVals] = useState({
    newCourse: true,
    messages: true,
    reminders: false,
    updates: true,
    promotions: false,
    email: true,
  });
  const toggle = (k) => setVals((v) => ({ ...v, [k]: !v[k] }));
  const groups = [
    {
      title: "PUSH NOTIFICATIONS",
      items: [
        {
          key: "newCourse",
          label: "New Course Available",
          sub: "Matches your interests",
        },
        { key: "messages", label: "Messages", sub: "New message received" },
        {
          key: "reminders",
          label: "Class Reminders",
          sub: "30 min before class",
        },
      ],
    },
    {
      title: "APP NOTIFICATIONS",
      items: [
        { key: "updates", label: "App Updates", sub: "New features" },
        { key: "promotions", label: "Promotions", sub: "Deals and offers" },
      ],
    },
    {
      title: "EMAIL",
      items: [{ key: "email", label: "Email Digest", sub: "Weekly summary" }],
    },
  ];
  return (
    <SafeAreaView
      style={[sh.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <BackHeader title="Notifications" onBack={onBack} C={C} />
      <ScrollView contentContainerStyle={sh.scrollPad}>
        {groups.map((g) => (
          <View key={g.title} style={{ marginBottom: 20 }}>
            <Text style={[sh.sectionLabel, { color: C.textSub }]}>
              {g.title}
            </Text>
            <View style={[sh.card, { backgroundColor: C.card }]}>
              {g.items.map((item, i) => (
                <View key={item.key}>
                  {i > 0 && (
                    <View
                      style={[sh.menuDivider, { backgroundColor: C.divider }]}
                    />
                  )}
                  <View style={sh.switchRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={[sh.switchLabel, { color: C.text }]}>
                        {item.label}
                      </Text>
                      <Text style={[sh.switchSub, { color: C.textSub }]}>
                        {item.sub}
                      </Text>
                    </View>
                    <Switch
                      value={vals[item.key]}
                      onValueChange={() => toggle(item.key)}
                      trackColor={{ false: C.border, true: C.primary }}
                      thumbColor="#fff"
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const LanguageScreen = ({ onBack, language, onLanguageChange, C }) => {
  const langs = [
    { label: "English", native: "English", flag: "🇬🇧" },
    { label: "French", native: "Français", flag: "🇫🇷" },
    { label: "Arabic", native: "العربية", flag: "🇩🇿" },
  ];
  return (
    <SafeAreaView
      style={[sh.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <BackHeader title="Language" onBack={onBack} C={C} />
      <ScrollView contentContainerStyle={sh.scrollPad}>
        <View style={[sh.card, { backgroundColor: C.card }]}>
          {langs.map((lang, i) => (
            <View key={lang.label}>
              {i > 0 && (
                <View
                  style={[sh.menuDivider, { backgroundColor: C.divider }]}
                />
              )}
              <TouchableOpacity
                style={sh.langRow}
                onPress={() => {
                  onLanguageChange(lang.label);
                  Alert.alert(
                    "Language Updated",
                    `App language set to ${lang.label}`,
                  );
                }}
              >
                <Text style={sh.flag}>{lang.flag}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[sh.switchLabel, { color: C.text }]}>
                    {lang.label}
                  </Text>
                  <Text style={[sh.switchSub, { color: C.textSub }]}>
                    {lang.native}
                  </Text>
                </View>
                {language === lang.label && (
                  <View
                    style={[sh.checkCircle, { backgroundColor: C.primary }]}
                  >
                    <Icon
                      name="check"
                      size={13}
                      color="#fff"
                      strokeWidth={2.5}
                    />
                  </View>
                )}
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Theme Screen — THE ONE THAT ACTUALLY WORKS ─────────────────
const ThemeScreen = ({ onBack, themeMode, onThemeChange, C }) => {
  const themes = [
    {
      id: "light",
      label: "Light",
      icon: "sun",
      bgPreview: "#F5F5F5",
      cardPreview: "#FFFFFF",
      barPreview: "#E5E7EB",
    },
    {
      id: "dark",
      label: "Dark",
      icon: "moon",
      bgPreview: "#1A1A2E",
      cardPreview: "#1E1E30",
      barPreview: "#2A2A3E",
    },
    {
      id: "system",
      label: "System",
      icon: "monitor",
      bgPreview: "#EDE9FF",
      cardPreview: "#FFFFFF",
      barPreview: "#D1D5DB",
    },
  ];

  const apply = (id) => {
    onThemeChange(id);
  };

  return (
    <SafeAreaView
      style={[sh.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <BackHeader title="Theme" onBack={onBack} C={C} />
      <ScrollView contentContainerStyle={sh.scrollPad}>
        <Text
          style={[
            sh.sectionLabel,
            { color: C.textSub, marginHorizontal: 0, marginTop: 8 },
          ]}
        >
          CHOOSE APPEARANCE
        </Text>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
          {themes.map((t) => {
            const active = themeMode === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                style={{ flex: 1, alignItems: "center", gap: 10 }}
                onPress={() => apply(t.id)}
                activeOpacity={0.85}
              >
                {/* Mini phone preview */}
                <View
                  style={{
                    width: "100%",
                    aspectRatio: 0.62,
                    borderRadius: 18,
                    backgroundColor: t.bgPreview,
                    borderWidth: 2.5,
                    borderColor: active ? C.primary : C.border,
                    padding: 10,
                    overflow: "hidden",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: active ? 4 : 1 },
                    shadowOpacity: active ? 0.18 : 0.05,
                    shadowRadius: active ? 10 : 4,
                    elevation: active ? 6 : 1,
                  }}
                >
                  {/* Status bar sim */}
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <View
                      style={{
                        width: 20,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: t.barPreview,
                      }}
                    />
                    <View
                      style={{
                        width: 12,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: t.barPreview,
                      }}
                    />
                  </View>
                  {/* Card sim */}
                  <View
                    style={{
                      backgroundColor: t.cardPreview,
                      borderRadius: 8,
                      padding: 6,
                      marginBottom: 6,
                    }}
                  >
                    <View
                      style={{
                        width: "70%",
                        height: 5,
                        borderRadius: 2,
                        backgroundColor: t.barPreview,
                        marginBottom: 4,
                      }}
                    />
                    <View
                      style={{
                        width: "45%",
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: t.barPreview,
                      }}
                    />
                  </View>
                  <View
                    style={{
                      backgroundColor: t.cardPreview,
                      borderRadius: 8,
                      padding: 6,
                    }}
                  >
                    <View
                      style={{
                        width: "85%",
                        height: 5,
                        borderRadius: 2,
                        backgroundColor: t.barPreview,
                        marginBottom: 4,
                      }}
                    />
                    <View
                      style={{
                        width: "55%",
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: t.barPreview,
                      }}
                    />
                  </View>
                </View>

                {/* Label */}
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
                >
                  <Icon
                    name={t.icon}
                    size={14}
                    color={active ? C.primary : C.textSub}
                    strokeWidth={2}
                  />
                  <Text
                    style={{
                      fontSize: 13,
                      fontFamily: active
                        ? "Ubuntu_700Bold"
                        : "Ubuntu_500Medium",
                      color: active ? C.primary : C.textSub,
                    }}
                  >
                    {t.label}
                  </Text>
                </View>

                {/* Active dot */}
                {active && (
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: C.primary,
                      marginTop: -4,
                    }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Current mode info */}
        <View style={[sh.card, { backgroundColor: C.card, marginTop: 28 }]}>
          <View
            style={{
              padding: 16,
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Icon
              name={
                themeMode === "dark"
                  ? "moon"
                  : themeMode === "light"
                    ? "sun"
                    : "monitor"
              }
              size={20}
              color={C.primary}
              strokeWidth={1.8}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "Ubuntu_500Medium",
                  color: C.text,
                }}
              >
                {themeMode === "system"
                  ? "Following system setting"
                  : `${themeMode.charAt(0).toUpperCase() + themeMode.slice(1)} mode active`}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: "Ubuntu_400Regular",
                  color: C.textSub,
                  marginTop: 2,
                }}
              >
                {themeMode === "system"
                  ? "Changes with your device appearance"
                  : "Applied across the entire app"}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const AboutScreen = ({ onBack, C }) => (
  <SafeAreaView style={[sh.screen, { backgroundColor: C.bg }]} edges={["top"]}>
    <BackHeader title="About App" onBack={onBack} C={C} />
    <ScrollView contentContainerStyle={sh.scrollPad}>
      <View
        style={{ alignItems: "center", paddingVertical: 28, marginBottom: 8 }}
      >
        <View
          style={{
            width: 76,
            height: 76,
            borderRadius: 22,
            backgroundColor: C.primary,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 36 }}>📚</Text>
        </View>
        <Text
          style={{ fontSize: 20, fontFamily: "Ubuntu_700Bold", color: C.text }}
        >
          EduLink
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontFamily: "Ubuntu_400Regular",
            color: C.textSub,
            marginTop: 3,
          }}
        >
          Version 1.0.0
        </Text>
      </View>
      <View style={[sh.card, { backgroundColor: C.card }]}>
        {["Privacy Policy", "Terms of Service", "Open Source Licenses"].map(
          (item, i) => (
            <View key={i}>
              {i > 0 && (
                <View
                  style={[sh.menuDivider, { backgroundColor: C.divider }]}
                />
              )}
              <TouchableOpacity style={sh.menuRow}>
                <Text style={[sh.menuLabel, { flex: 1, color: C.text }]}>
                  {item}
                </Text>
                <Icon
                  name="chevronRight"
                  size={16}
                  color={C.textSub}
                  strokeWidth={1.6}
                />
              </TouchableOpacity>
            </View>
          ),
        )}
        <View style={[sh.menuDivider, { backgroundColor: C.divider }]} />
        <View style={sh.menuRow}>
          <Text style={[sh.menuLabel, { flex: 1, color: C.text }]}>
            App Version
          </Text>
          <Text style={[sh.menuValue, { color: C.textSub }]}>1.0.0</Text>
        </View>
      </View>
      <Text
        style={{
          textAlign: "center",
          fontSize: 12,
          fontFamily: "Ubuntu_400Regular",
          color: C.textSub,
          marginTop: 28,
        }}
      >
        Made with ❤️ for students, teachers & schools
      </Text>
    </ScrollView>
  </SafeAreaView>
);

const ContactScreen = ({ onBack, C }) => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const send = () => {
    const e = {};
    if (!subject) e.subject = "Please enter a subject";
    if (!message) e.message = "Please write a message";
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setSubject("");
      setMessage("");
      setErrors({});
    }, 2500);
  };
  return (
    <SafeAreaView
      style={[sh.screen, { backgroundColor: C.bg }]}
      edges={["top"]}
    >
      <BackHeader title="Contact Us" onBack={onBack} C={C} />
      <ScrollView contentContainerStyle={sh.scrollPad}>
        <View style={[sh.card, { backgroundColor: C.card, marginBottom: 20 }]}>
          {[
            {
              emoji: "📧",
              label: "Email Support",
              value: "support@edulink.dz",
            },
            { emoji: "💬", label: "Live Chat", value: "Available 9am – 6pm" },
          ].map((item, i) => (
            <View key={i}>
              {i > 0 && (
                <View
                  style={[sh.menuDivider, { backgroundColor: C.divider }]}
                />
              )}
              <TouchableOpacity style={sh.menuRow}>
                <Text style={{ fontSize: 22, marginRight: 12 }}>
                  {item.emoji}
                </Text>
                <View style={{ flex: 1 }}>
                  <Text style={[sh.switchLabel, { color: C.text }]}>
                    {item.label}
                  </Text>
                  <Text style={[sh.switchSub, { color: C.textSub }]}>
                    {item.value}
                  </Text>
                </View>
                <Icon
                  name="chevronRight"
                  size={16}
                  color={C.textSub}
                  strokeWidth={1.6}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <Input
          label="Subject"
          value={subject}
          onChange={(v) => {
            setSubject(v);
            setErrors((e) => ({ ...e, subject: "" }));
          }}
          placeholder="What can we help you with?"
          error={errors.subject}
          C={C}
        />
        <Text style={[sh.inputLabel, { color: C.textSub }]}>Message</Text>
        <TextInput
          style={[
            sh.inputWrap,
            {
              height: 110,
              textAlignVertical: "top",
              paddingTop: 12,
              paddingHorizontal: 14,
              marginBottom: 4,
              backgroundColor: C.inputBg,
              borderColor: errors.message ? C.danger : C.inputBorder,
              color: C.text,
            },
          ]}
          value={message}
          onChangeText={(v) => {
            setMessage(v);
            setErrors((e) => ({ ...e, message: "" }));
          }}
          placeholder="Describe your issue..."
          placeholderTextColor={C.textSub}
          multiline
        />
        {errors.message ? (
          <Text style={[sh.errorText, { color: C.danger, marginBottom: 12 }]}>
            {errors.message}
          </Text>
        ) : (
          <View style={{ marginBottom: 16 }} />
        )}
        <PrimaryBtn label="Send Message" onPress={send} done={done} C={C} />
      </ScrollView>
    </SafeAreaView>
  );
};

// ─── Main Profile ─────────────────────────────────────────────
const MainProfile = ({ onNavigate, onLogout, avatar, language, C }) => (
  <SafeAreaView style={[sh.screen, { backgroundColor: C.bg }]} edges={["top"]}>
    <View
      style={[
        sh.header,
        { backgroundColor: C.card, borderBottomColor: C.border },
      ]}
    >
      <View style={{ width: 36 }} />
      <Text style={[sh.headerTitle, { color: C.text }]}>Profile</Text>
      <View style={{ width: 36 }} />
    </View>
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={[sh.profileCard, { backgroundColor: C.card }]}>
        <TouchableOpacity
          onPress={() => onNavigate("manageProfile")}
          activeOpacity={0.85}
        >
          <View style={sh.avatar}>
            {avatar ? (
              <Image source={{ uri: avatar }} style={sh.avatarImg} />
            ) : (
              <Text style={sh.avatarInitial}>F</Text>
            )}
          </View>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[sh.profileName, { color: C.text }]}>Fatima benm</Text>
          <Text style={[sh.profileRole, { color: C.textSub }]}>student</Text>
          <StarRating rating={4.2} C={C} />
        </View>
      </View>

      <Text style={[sh.sectionLabel, { color: C.textSub }]}>Account</Text>
      <View style={[sh.card, { backgroundColor: C.card }]}>
        <MenuRow
          iconName="user"
          label="Manage Profile"
          onPress={() => onNavigate("manageProfile")}
          C={C}
        />
        <MenuRow
          iconName="lock"
          label="Password & Security"
          onPress={() => onNavigate("password")}
          C={C}
        />
        <MenuRow
          iconName="bell"
          label="Notifications"
          onPress={() => onNavigate("notifications")}
          C={C}
        />
        <MenuRow
          iconName="globe"
          label="Language"
          value={language}
          onPress={() => onNavigate("language")}
          last
          C={C}
        />
      </View>

      <Text style={[sh.sectionLabel, { color: C.textSub }]}>Preferences</Text>
      <View style={[sh.card, { backgroundColor: C.card }]}>
        <MenuRow
          iconName="info"
          label="About App"
          onPress={() => onNavigate("about")}
          C={C}
        />
        <MenuRow
          iconName="moon"
          label="Theme"
          onPress={() => onNavigate("theme")}
          C={C}
        />
        <MenuRow
          iconName="chat"
          label="Contact Us"
          onPress={() => onNavigate("contact")}
          last
          C={C}
        />
      </View>

      <View
        style={[
          sh.card,
          {
            backgroundColor: C.card,
            marginTop: 16,
            marginBottom: 40,
            marginHorizontal: 16,
          },
        ]}
      >
        <MenuRow iconName="logout" label="Log out" onPress={onLogout} C={C} />
        <MenuRow
          iconName="trash"
          label="Delete My Account"
          onPress={() => onNavigate("deleteAccount")}
          danger
          last
          C={C}
        />
      </View>
    </ScrollView>
  </SafeAreaView>
);

// ═══════════════════════════════════════════
//  ROOT EXPORT
// ═══════════════════════════════════════════
export default function StudentProfileScreen() {
  const router = useRouter();
  const { C, themeMode, setThemeMode } = useTheme();

  const [screen, setScreen] = useState("profile");
  const [avatar, setAvatar] = useState(null);
  const [language, setLanguage] = useState("English");

  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  });
  if (!fontsLoaded) return null;

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => router.replace("/"),
      },
    ]);
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Account",
      "This will permanently delete your account. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => {} },
      ],
    );
  };

  const navigate = (s) => {
    if (s === "deleteAccount") {
      handleDelete();
      return;
    }
    setScreen(s);
  };
  const back = () => setScreen("profile");

  if (screen === "manageProfile")
    return (
      <ManageProfileScreen
        onBack={back}
        avatar={avatar}
        onAvatarChange={setAvatar}
        C={C}
      />
    );
  if (screen === "password") return <PasswordScreen onBack={back} C={C} />;
  if (screen === "notifications")
    return <NotificationsScreen onBack={back} C={C} />;
  if (screen === "language")
    return (
      <LanguageScreen
        onBack={back}
        language={language}
        onLanguageChange={setLanguage}
        C={C}
      />
    );
  if (screen === "about") return <AboutScreen onBack={back} C={C} />;
  if (screen === "theme")
    return (
      <ThemeScreen
        onBack={back}
        themeMode={themeMode}
        onThemeChange={setThemeMode}
        C={C}
      />
    );
  if (screen === "contact") return <ContactScreen onBack={back} C={C} />;

  return (
    <MainProfile
      onNavigate={navigate}
      onLogout={handleLogout}
      avatar={avatar}
      language={language}
      C={C}
    />
  );
}

// ─── Styles ───────────────────────────────────────────────────
const sh = StyleSheet.create({
  screen: { flex: 1 },
  scrollPad: { padding: 16, paddingBottom: 40 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 17, fontFamily: "Ubuntu_700Bold" },
  backHeader: {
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
  backHeaderTitle: { fontSize: 16, fontFamily: "Ubuntu_700Bold" },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 16,
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#C9B99A",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarImg: { width: 62, height: 62, borderRadius: 31 },
  avatarInitial: { fontSize: 26, fontFamily: "Ubuntu_700Bold", color: "#fff" },
  profileName: { fontSize: 17, fontFamily: "Ubuntu_700Bold" },
  profileRole: {
    fontSize: 13,
    fontFamily: "Ubuntu_400Regular",
    marginTop: 1,
    marginBottom: 1,
  },

  avatarSection: { alignItems: "center", marginBottom: 24 },
  avatarLarge: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLargeImg: { width: 90, height: 90, borderRadius: 45 },
  avatarInitialLarge: {
    fontSize: 38,
    fontFamily: "Ubuntu_700Bold",
    color: "#fff",
  },
  cameraOverlay: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  avatarHint: { fontSize: 12, fontFamily: "Ubuntu_400Regular", marginTop: 10 },

  sectionLabel: {
    fontSize: 12,
    fontFamily: "Ubuntu_500Medium",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginHorizontal: 20,
    marginTop: 22,
    marginBottom: 8,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },

  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuIconWrap: { width: 28, marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 15, fontFamily: "Ubuntu_500Medium" },
  menuRight: { flexDirection: "row", alignItems: "center", gap: 4 },
  menuValue: { fontSize: 13, fontFamily: "Ubuntu_400Regular", marginRight: 2 },
  menuDivider: { height: 1, marginLeft: 56 },

  inputLabel: { fontSize: 13, fontFamily: "Ubuntu_500Medium", marginBottom: 8 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  inputText: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 15,
    fontFamily: "Ubuntu_400Regular",
  },
  errorText: {
    fontSize: 12,
    fontFamily: "Ubuntu_400Regular",
    marginTop: 4,
    marginLeft: 2,
  },

  primaryBtn: {
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  primaryBtnText: { fontSize: 15, fontFamily: "Ubuntu_700Bold", color: "#fff" },

  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  switchLabel: { fontSize: 15, fontFamily: "Ubuntu_500Medium" },
  switchSub: { fontSize: 12, fontFamily: "Ubuntu_400Regular", marginTop: 2 },

  langRow: { flexDirection: "row", alignItems: "center", padding: 16, gap: 14 },
  flag: { fontSize: 26 },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
