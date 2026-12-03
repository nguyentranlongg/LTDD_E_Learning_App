import { FlatList, StyleSheet, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import SearchResultCard from "./SearchResultCard"
import ResultsCount from "./ResultsCount"
import { FadeInItem } from "../common/Animated"
import { EmptyView } from "../common/ScreenState"
import { Course } from "../../types"
import { useAppDispatch, useAppSelector } from "../../store"
import { toggleWishlist } from "../../store/userActions"
import { useResponsive } from "../../hooks/useResponsive"

interface SearchResultsListProps {
  results: Course[]
  header?: React.ReactElement
}

// Danh sách kết quả, dùng chung cho màn Search và CourseList.
// numColumns thay đổi theo độ rộng màn hình (responsive).
export default function SearchResultsList({ results, header }: SearchResultsListProps) {
  const navigation = useNavigation()
  const dispatch = useAppDispatch()
  const wishlist = useAppSelector((s) => s.auth.user?.wishlist ?? [])
  const { listColumns } = useResponsive()

  return (
    <FlatList
      key={listColumns} // FlatList không cho đổi numColumns "nóng", nên đổi key để render lại
      data={results}
      numColumns={listColumns}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View>
          {header}
          <ResultsCount count={results.length} />
        </View>
      }
      ListEmptyComponent={<EmptyView icon="🔍" title="No courses found" message="Try another keyword or filter." />}
      renderItem={({ item, index }) => (
        <FadeInItem index={index} style={{ flex: 1 / listColumns, padding: 6 }}>
          <SearchResultCard
            course={item}
            isSaved={wishlist.includes(item.id)}
            onToggleSave={() => dispatch(toggleWishlist(item.id))}
            onPress={() => navigation.navigate("CourseDetail", { courseId: item.id })}
          />
        </FadeInItem>
      )}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    />
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
})
