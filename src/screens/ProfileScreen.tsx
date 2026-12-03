import { Alert, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import { Paragraph, XStack, YStack } from "tamagui"
import ProfileHeader from "../components/profile/ProfileHeader"
import CoverImage from "../components/profile/CoverImage"
import UserInfo from "../components/profile/UserInfo"
import StatsSection from "../components/profile/StatsSection"
import SavedCoursesSection from "../components/profile/SavedCoursesSection"
import { useAppDispatch, useAppSelector } from "../store"
import { selectMyCourses, selectWishlistCourses } from "../store/selectors"
import { logout } from "../store/authSlice"
import { clearChat } from "../store/chatSlice"
import { colors } from "../theme/colors"

// Một dòng menu (viết bằng Tamagui XStack)
function MenuItem({ icon, label, onPress, danger }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void; danger?: boolean }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <XStack items="center" gap="$3" py="$3" px="$4" borderBottomWidth={1} borderColor={colors.border}>
        <Ionicons name={icon} size={22} color={danger ? colors.danger : colors.primary} />
        <Paragraph flex={1} color={danger ? colors.danger : colors.text} fontWeight="500">
          {label}
        </Paragraph>
        {!danger && <Ionicons name="chevron-forward" size={18} color={colors.muted} />}
      </XStack>
    </TouchableOpacity>
  )
}

export default function ProfileScreen() {
  const navigation = useNavigation()
  const dispatch = useAppDispatch()
  const user = useAppSelector((s) => s.auth.user)!
  const saved = useAppSelector(selectWishlistCourses)
  const myCourses = useAppSelector(selectMyCourses)

  const ongoing = myCourses.filter((c) => c.progress < 100).length
  const completed = myCourses.length - ongoing

  const handleLogout = () => {
    const doLogout = () => {
      dispatch(clearChat())
      dispatch(logout())
    }
    // Alert nhiều nút không hoạt động trên web, nên dùng confirm()
    if (Platform.OS === "web") {
      if (window.confirm("Do you want to log out?")) doLogout()
      return
    }
    Alert.alert("Log out", "Do you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: doLogout },
    ])
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.inner}>
        <ProfileHeader onEditPress={() => navigation.navigate("EditProfile")} />
        <CoverImage avatar={user.avatar} />
        <UserInfo name={user.name} role={user.role} email={user.email} />
        <StatsSection
          stats={[
            { label: "Saved", value: saved.length, onPress: () => navigation.navigate("Wishlist") },
            { label: "On Going", value: ongoing, onPress: () => navigation.navigate("Main", { screen: "MyCourseTab" }) },
            { label: "Completed", value: completed, onPress: () => navigation.navigate("Main", { screen: "MyCourseTab" }) },
          ]}
        />

        <YStack mx="$4" mb="$4" rounded="$4" borderWidth={1} borderColor={colors.border} overflow="hidden">
          <MenuItem icon="person-outline" label="Edit profile" onPress={() => navigation.navigate("EditProfile")} />
          <MenuItem icon="cart-outline" label={`My cart (${user.cart.length})`} onPress={() => navigation.navigate("Cart")} />
          <MenuItem icon="heart-outline" label="Wishlist" onPress={() => navigation.navigate("Wishlist")} />
          <MenuItem icon="sparkles-outline" label="AI study assistant" onPress={() => navigation.navigate("Main", { screen: "AssistantTab" })} />
          <MenuItem icon="log-out-outline" label="Log out" onPress={handleLogout} danger />
        </YStack>

        <SavedCoursesSection courses={saved} limit={3} onSeeAll={() => navigation.navigate("Wishlist")} />
        <View style={styles.bottomPadding} />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  inner: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
  },
  bottomPadding: {
    height: 20,
  },
})
