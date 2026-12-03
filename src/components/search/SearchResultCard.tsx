import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { Course } from "../../types"
import { getImageSource } from "../../utils/image"
import { finalPrice, formatPrice } from "../../utils/course"
import { HeartButton } from "../common/Animated"

interface SearchResultCardProps {
  course: Course
  isSaved: boolean
  onToggleSave: () => void
  onPress: () => void
}

export default function SearchResultCard({ course, isSaved, onToggleSave, onPress }: SearchResultCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        <Image source={getImageSource(course.image)} style={styles.image} />
        {course.isBestSeller && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Best-seller</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {course.title}
            </Text>
            <Text style={styles.instructor}>{course.instructor}</Text>
          </View>
          <HeartButton active={isSaved} onPress={onToggleSave} inactiveColor="#ccc" />
        </View>

        <Text style={styles.price}>{formatPrice(finalPrice(course))}</Text>

        <View style={styles.footer}>
          <View style={styles.ratingContainer}>
            <MaterialCommunityIcons name="star" size={16} color="#ffc107" />
            <Text style={styles.rating}>{course.rating}</Text>
            <Text style={styles.reviews}>({course.reviewCount})</Text>
          </View>
          <Text style={styles.lessons}>{course.lessons.length} lessons</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    gap: 12,
    flex: 1,
  },
  imageContainer: {
    position: "relative",
    width: 100,
    height: 100,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#00bcd4",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingRight: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  instructor: {
    fontSize: 12,
    color: "#999",
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#00bcd4",
    marginVertical: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },
  reviews: {
    fontSize: 12,
    color: "#999",
  },
  lessons: {
    fontSize: 12,
    color: "#999",
  },
})
