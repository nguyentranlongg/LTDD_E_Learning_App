import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import MyCourseHeader from "../components/mycourse/MyCourseHeader";
import PromoBanner from "../components/mycourse/PromoBanner";
import TabNavigation from "../components/mycourse/TabNavigation";
import CourseList from "../components/mycourse/CourseList";
import { EmptyView } from "../components/common/ScreenState";
import { useAppSelector } from "../store";
import { selectMyCourses } from "../store/selectors";

export default function MyCourseScreen() {
  const [activeTab, setActiveTab] = useState("all");
  const navigation = useNavigation();
  const myCourses = useAppSelector(selectMyCourses);

  const coursesToDisplay = myCourses.filter(({ progress }) => {
    if (activeTab === "ongoing") return progress < 100;
    if (activeTab === "completed") return progress === 100;
    return true;
  });

  const goExplore = () => navigation.navigate("Main", { screen: "SearchTab" });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <MyCourseHeader onCartPress={() => navigation.navigate("Cart")} />
      <PromoBanner onPress={goExplore} />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      {coursesToDisplay.length === 0 ? (
        <EmptyView
          icon={activeTab === "completed" ? "🏆" : "📚"}
          title={activeTab === "completed" ? "No completed courses yet" : "No courses here"}
          message="Courses you buy will appear here."
          actionLabel="Explore courses"
          onAction={goExplore}
        />
      ) : (
        <CourseList
          items={coursesToDisplay}
          onCoursePress={(course) => navigation.navigate("CourseLearning", { courseId: course.id })}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
