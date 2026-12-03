import { useState } from "react"
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, ImageBackground } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import CourseLessonsTab from "../components/courselearning/CourseLessonsTab"
import CourseProjectsTab from "../components/courselearning/CourseProjectsTab"
import CourseQATab from "../components/courselearning/CourseQATab"
import { ProgressBar } from "../components/common/Animated"
import { EmptyView } from "../components/common/ScreenState"
import { useAppDispatch, useAppSelector } from "../store"
import { selectCourseById } from "../store/selectors"
import { toggleLessonComplete } from "../store/userActions"
import { getImageSource } from "../utils/image"
import { progressOf } from "../utils/course"
import { RootScreenProps } from "../navigation/types"

const TABS = [
  { id: "lessons", label: "LESSONS" },
  { id: "projects", label: "PROJECTS" },
  { id: "qa", label: "Q&A" },
]

export default function CourseLearningScreen({ route, navigation }: RootScreenProps<"CourseLearning">) {
  const [activeTab, setActiveTab] = useState("lessons")
  const insets = useSafeAreaInsets()
  const dispatch = useAppDispatch()
  const { courseId } = route.params

  const course = useAppSelector(selectCourseById(courseId))
  const enrollment = useAppSelector((s) => s.auth.user?.enrolled.find((e) => e.courseId === courseId))

  if (!course || !enrollment) {
    return <EmptyView title="You have not enrolled in this course" actionLabel="Go back" onAction={() => navigation.goBack()} />
  }

  const progress = progressOf(course, enrollment)

  const renderTabContent = () => {
    switch (activeTab) {
      case "projects":
        return <CourseProjectsTab />
      case "qa":
        return <CourseQATab />
      default:
        return (
          <CourseLessonsTab
            lessons={course.lessons}
            completed={enrollment.completedLessons}
            onToggle={(lessonId) => dispatch(toggleLessonComplete(course.id, lessonId))}
          />
        )
    }
  }

  return (
    <View style={styles.container}>
      <ImageBackground source={getImageSource(course.image)} style={styles.headerBackground} resizeMode="cover">
        <View style={[styles.overlay, { paddingTop: insets.top + 8 }]}>
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.title} numberOfLines={1}>
              {course.title}
            </Text>
            {/* Mở trợ lý AI kèm ngữ cảnh khóa học đang học */}
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => navigation.navigate("Main", { screen: "AssistantTab", params: { courseId: course.id } })}
            >
              <Ionicons name="sparkles" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.progressBox}>
            <Text style={styles.progressText}>
              {progress === 100 ? "🎉 Course completed!" : `${progress}% complete`}
            </Text>
            <ProgressBar progress={progress} height={8} />
          </View>
        </View>
      </ImageBackground>

      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity key={tab.id} onPress={() => setActiveTab(tab.id)}>
            <Text style={[styles.tab, activeTab === tab.id && styles.activeTab]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        {renderTabContent()}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fafafa" },
  headerBackground: { width: "100%" },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 16,
  },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  iconButton: { padding: 8 },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    flex: 1,
  },
  progressBox: { gap: 6 },
  progressText: { color: "#fff", fontWeight: "600" },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  tab: { fontSize: 15, color: "#666" },
  activeTab: {
    color: "#000",
    fontWeight: "bold",
    borderBottomWidth: 2,
    borderColor: "#00BCD4",
    paddingBottom: 4,
  },
  content: { flex: 1 },
  contentInner: { width: "100%", maxWidth: 800, alignSelf: "center" },
})
