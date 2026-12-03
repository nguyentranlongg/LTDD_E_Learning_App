import { useMemo } from "react";
import { FlatList } from "react-native";
import { YStack } from "tamagui";
import ScreenHeader from "../components/common/ScreenHeader";
import CourseCard from "../components/home/CourseCard";
import { FadeInItem } from "../components/common/Animated";
import { EmptyView } from "../components/common/ScreenState";
import { useAppSelector } from "../store";
import { filterCourses } from "../utils/filterCourses";
import { useResponsive } from "../hooks/useResponsive";
import { RootScreenProps } from "../navigation/types";
import { colors } from "../theme/colors";

// Màn danh sách khóa học dạng lưới: mở từ "View more" hoặc khi chọn danh mục
export default function CourseListScreen({ route, navigation }: RootScreenProps<"CourseList">) {
  const { title, category, sort } = route.params;
  const courses = useAppSelector((s) => s.courses.items);
  const { gridColumns } = useResponsive();

  const data = useMemo(() => {
    let list = filterCourses(courses, { category, sort });
    if (title === "Special offers") list = list.filter((c) => c.discount > 0);
    return list;
  }, [courses, category, sort, title]);

  return (
    <YStack flex={1} bg={colors.background}>
      <ScreenHeader title={`${title} (${data.length})`} />
      <FlatList
        key={gridColumns}
        data={data}
        numColumns={gridColumns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
        ListEmptyComponent={<EmptyView title="No courses yet" message="Please check back later." />}
        renderItem={({ item, index }) => (
          <FadeInItem index={index} style={{ flex: 1 / gridColumns, padding: 6 }}>
            <CourseCard
              course={item}
              width="100%"
              onPress={() => navigation.navigate("CourseDetail", { courseId: item.id })}
            />
          </FadeInItem>
        )}
      />
    </YStack>
  );
}
