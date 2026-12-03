import { useEffect, useMemo, useState } from "react";
import { View, StyleSheet } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import SearchHeader from "../components/search/SearchHeader";
import SearchResultsList from "../components/search/SearchResultsList";
import FilterPanel from "../components/search/FilterPanel";
import { useAppSelector } from "../store";
import { filterCourses } from "../utils/filterCourses";
import { CourseSort, TabParamList } from "../navigation/types";

export default function SearchScreen() {
  const route = useRoute<RouteProp<TabParamList, "SearchTab">>();
  const courses = useAppSelector((s) => s.courses.items);

  const [searchQuery, setSearchQuery] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState<string | null>(route.params?.category ?? null);
  const [sort, setSort] = useState<CourseSort>("popular");

  // Khi màn khác mở Search kèm category thì cập nhật bộ lọc
  useEffect(() => {
    if (route.params?.category) setCategory(route.params.category);
  }, [route.params?.category]);

  // useMemo: chỉ lọc lại khi từ khóa / bộ lọc / dữ liệu thay đổi
  const results = useMemo(
    () => filterCourses(courses, { query: searchQuery, category, sort }),
    [courses, searchQuery, category, sort]
  );

  return (
    <View style={styles.container}>
      <SearchHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onFilterPress={() => setShowFilter(!showFilter)}
        filterActive={showFilter || category !== null || sort !== "popular"}
      />
      {showFilter && (
        <FilterPanel category={category} sort={sort} onCategoryChange={setCategory} onSortChange={setSort} />
      )}
      <SearchResultsList results={results} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
