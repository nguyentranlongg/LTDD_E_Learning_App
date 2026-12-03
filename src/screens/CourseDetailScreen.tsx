import { useState } from "react"
import { ScrollView, StyleSheet, View, Text, TouchableOpacity } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import CourseDetailHeader from "../components/coursedetail/CourseDetailHeader"
import TabNavigationDetail from "../components/coursedetail/TabNavigationDetail"
import CourseOverviewTab from "../components/coursedetail/CourseOverviewTab"
import CourseLessonsTab from "../components/coursedetail/CourseLessonsTab"
import CourseReviewTab from "../components/coursedetail/CourseReviewTab"
import { EmptyView } from "../components/common/ScreenState"
import { useAppDispatch, useAppSelector } from "../store"
import { selectCourseById } from "../store/selectors"
import { addToCart, toggleWishlist } from "../store/userActions"
import { finalPrice, formatPrice } from "../utils/course"
import { useResponsive } from "../hooks/useResponsive"
import { RootScreenProps } from "../navigation/types"

export default function CourseDetailScreen({ route, navigation }: RootScreenProps<"CourseDetail">) {
  const [activeTab, setActiveTab] = useState("overview")
  const dispatch = useAppDispatch()
  const insets = useSafeAreaInsets()
  const { isTablet, isLandscape } = useResponsive()

  const course = useAppSelector(selectCourseById(route.params.courseId))
  const user = useAppSelector((s) => s.auth.user)!

  if (!course) {
    return <EmptyView title="Course not found" actionLabel="Go back" onAction={() => navigation.goBack()} />
  }

  const isEnrolled = user.enrolled.some((e) => e.courseId === course.id)
  const inCart = user.cart.includes(course.id)
  const isSaved = user.wishlist.includes(course.id)

  const renderTabContent = () => {
    switch (activeTab) {
      case "lessons":
        return <CourseLessonsTab lessons={course.lessons} unlocked={isEnrolled} />
      case "review":
        return <CourseReviewTab course={course} canReview={isEnrolled} />
      default:
        return <CourseOverviewTab course={course} />
    }
  }

  const handleBuyNow = () => {
    dispatch(addToCart(course.id))
    navigation.navigate("Cart")
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Responsive: giới hạn bề ngang và tăng chiều cao ảnh trên tablet */}
        <View style={styles.inner}>
          <CourseDetailHeader
            course={course}
            isSaved={isSaved}
            onToggleSave={() => dispatch(toggleWishlist(course.id))}
            imageHeight={isTablet && !isLandscape ? 320 : isLandscape ? 200 : 220}
          />
          <TabNavigationDetail activeTab={activeTab} onTabChange={setActiveTab} />
          {renderTabContent()}
        </View>
      </ScrollView>

      {/* Thanh hành động cố định ở dưới */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12 }]}>
        {isEnrolled ? (
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={0.85}
            onPress={() => navigation.navigate("CourseLearning", { courseId: course.id })}
          >
            <LinearGradient colors={["#4A90E2", "#357ABD"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradientButton}>
              <Ionicons name="play-circle-outline" size={22} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.buttonText}>Continue Learning</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <>
            <View style={styles.priceBox}>
              <Text style={styles.price}>{formatPrice(finalPrice(course))}</Text>
              {course.discount > 0 && <Text style={styles.oldPrice}>${course.price}</Text>}
            </View>
            <TouchableOpacity
              style={styles.outlineButton}
              onPress={() => (inCart ? navigation.navigate("Cart") : dispatch(addToCart(course.id)))}
            >
              <Ionicons name={inCart ? "cart" : "cart-outline"} size={20} color="#00BCD4" />
              <Text style={styles.outlineText}>{inCart ? "In cart" : "Add"}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1 }} activeOpacity={0.85} onPress={handleBuyNow}>
              <LinearGradient colors={["#00BCD4", "#0097A7"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradientButton}>
                <Text style={styles.buttonText}>Buy now</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  inner: { width: "100%", maxWidth: 900, alignSelf: "center" },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  priceBox: { minWidth: 64 },
  price: { fontSize: 20, fontWeight: "800", color: "#00BCD4" },
  oldPrice: { fontSize: 12, color: "#999", textDecorationLine: "line-through" },
  outlineButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1.5,
    borderColor: "#00BCD4",
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  outlineText: { color: "#00BCD4", fontWeight: "600" },
  gradientButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
})
