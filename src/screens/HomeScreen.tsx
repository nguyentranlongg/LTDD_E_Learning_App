import { useMemo } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../components/home/Header";
import PromoBanner from "../components/home/PromoBanner";
import SectionTitle from "../components/home/SectionTitle";
import CategoriesGrid from "../components/home/CategoriesGrid";
import CourseCard from "../components/home/CourseCard";
import TeacherCard from "../components/home/TeacherCard";
import { ErrorView, LoadingView } from "../components/common/ScreenState";
import { FadeInItem } from "../components/common/Animated";
import { useAppDispatch, useAppSelector } from "../store";
import { fetchCourses } from "../store/courseSlice";
import { selectTeachers } from "../store/selectors";
import { useResponsive } from "../hooks/useResponsive";

export default function HomeScreen() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { items: courses, loading, error } = useAppSelector((s) => s.courses);
  const user = useAppSelector((s) => s.auth.user)!;
  const teachers = useAppSelector(selectTeachers);
  const { width, listColumns } = useResponsive();

  // Chia khóa học thành các nhóm để hiển thị
  const { popular, recommended, inspired } = useMemo(() => {
    const popular = [...courses].sort((a, b) => b.students - a.students).slice(0, 8);

    // Gợi ý: ưu tiên các danh mục mà user đã yêu thích / đã học
    const myIds = [...user.wishlist, ...user.enrolled.map((e) => e.courseId)];
    const myCategories = new Set(courses.filter((c) => myIds.includes(c.id)).map((c) => c.category));
    const notOwned = courses.filter((c) => !user.enrolled.some((e) => e.courseId === c.id));
    const recommended = [...notOwned]
      .sort((a, b) => Number(myCategories.has(b.category)) - Number(myCategories.has(a.category)) || b.rating - a.rating)
      .slice(0, 8);

    const inspired = courses.filter((c) => c.discount > 0).slice(0, 6);
    return { popular, recommended, inspired };
  }, [courses, user]);

  const openCourse = (id: string) => navigation.navigate("CourseDetail", { courseId: id });

  if (loading && courses.length === 0) return <LoadingView message="Loading courses..." />;
  if (error && courses.length === 0) return <ErrorView message={error} onRetry={() => dispatch(fetchCourses())} />;

  // Tablet / màn ngang: danh mục 6 cột trên 1 hàng, phone: 2 cột
  const categoryColumns = width >= 900 ? 6 : width >= 600 ? 3 : 2;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void dispatch(fetchCourses())} />}
    >
      <Header
        name={user.name}
        cartCount={user.cart.length}
        onCartPress={() => navigation.navigate("Cart")}
        onWishlistPress={() => navigation.navigate("Wishlist")}
      />
      <PromoBanner onPress={() => navigation.navigate("CourseList", { title: "Special offers", sort: "price" })} />

      <View style={styles.section}>
        <SectionTitle title="Categories" />
        <CategoriesGrid
          columns={categoryColumns}
          onSelect={(category) => navigation.navigate("CourseList", { title: category, category })}
        />
      </View>

      <View style={styles.section}>
        <SectionTitle
          title="Popular courses"
          onViewMore={() => navigation.navigate("CourseList", { title: "Popular courses", sort: "popular" })}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {popular.map((course, i) => (
            <FadeInItem key={course.id} index={i}>
              <CourseCard course={course} onPress={() => openCourse(course.id)} />
            </FadeInItem>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionTitle
          title="Recommended for you"
          onViewMore={() => navigation.navigate("CourseList", { title: "Top rated", sort: "rating" })}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {recommended.map((course, i) => (
            <FadeInItem key={course.id} index={i}>
              <CourseCard course={course} onPress={() => openCourse(course.id)} />
            </FadeInItem>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionTitle
          title="Course that inspires"
          onViewMore={() => navigation.navigate("CourseList", { title: "Special offers", sort: "price" })}
        />
        {/* Responsive: 1 cột trên phone, 2-3 cột trên tablet / màn ngang */}
        <View style={[styles.grid, { marginTop: 12 }]}>
          {inspired.map((course, i) => (
            <FadeInItem key={course.id} index={i} style={{ width: `${100 / listColumns}%`, padding: 6 }}>
              <CourseCard course={course} isVertical onPress={() => openCourse(course.id)} />
            </FadeInItem>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionTitle title="Top teachers" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.name} teacher={teacher} />
          ))}
        </ScrollView>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  section: {
    paddingHorizontal: 16,
    marginVertical: 16,
  },
  horizontalScroll: {
    marginTop: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
  },
});
