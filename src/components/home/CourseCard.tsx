import { View, Text, StyleSheet, TouchableOpacity, Image, DimensionValue } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { Course } from "../../types"
import { getImageSource } from "../../utils/image"
import { finalPrice, formatPrice } from "../../utils/course"

interface CourseCardProps {
  course: Course
  onPress: () => void
  isVertical?: boolean // true = thẻ nằm ngang (ảnh trái, chữ phải)
  width?: DimensionValue // chiều rộng thẻ dọc; mặc định 160 cho list cuộn ngang
}

function Price({ course }: { course: Course }) {
  return (
    <View style={styles.priceRow}>
      <Text style={styles.price}>{formatPrice(finalPrice(course))}</Text>
      {course.discount > 0 && <Text style={styles.oldPrice}>${course.price}</Text>}
    </View>
  )
}

export default function CourseCard({ course, onPress, isVertical, width = 160 }: CourseCardProps) {
  if (isVertical) {
    return (
      <TouchableOpacity style={styles.verticalContainer} onPress={onPress} activeOpacity={0.8}>
        <View style={styles.verticalImageContainer}>
          <Image source={getImageSource(course.image)} style={styles.verticalImage} />
          {course.discount > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{course.discount}% Off</Text>
            </View>
          )}
        </View>
        <View style={styles.verticalContent}>
          <Text style={styles.title} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.instructor}>{course.instructor}</Text>
          <View style={styles.footer}>
            <Price course={course} />
            <View style={styles.rating}>
              <Ionicons name="star" size={14} color="#FFB800" />
              <Text style={styles.ratingText}>
                {course.rating} ({course.reviewCount}) · {course.lessons.length} lessons
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <TouchableOpacity
      style={[styles.container, { width }, width === 160 && { marginRight: 12 }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image source={getImageSource(course.image)} style={styles.image} />
        {course.isBestSeller && (
          <View style={styles.bestSellerBadge}>
            <Text style={styles.bestSellerText}>Best seller</Text>
          </View>
        )}
        {course.discount > 0 && (
          <View style={[styles.discountBadge, { right: 8 }]}>
            <Text style={styles.discountText}>-{course.discount}%</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {course.title}
        </Text>
        <Text style={styles.instructor} numberOfLines={1}>
          {course.instructor}
        </Text>
        <View style={styles.footer}>
          <Price course={course} />
          <View style={styles.rating}>
            <Ionicons name="star" size={12} color="#FFB800" />
            <Text style={styles.ratingText}>{course.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 100,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  bestSellerBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#00BCD4",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  bestSellerText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
    minHeight: 34,
  },
  instructor: {
    fontSize: 11,
    color: "#999",
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 4,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#00BCD4",
  },
  oldPrice: {
    fontSize: 11,
    color: "#999",
    textDecorationLine: "line-through",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 10,
    color: "#666",
  },
  verticalContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
    flex: 1,
  },
  verticalImageContainer: {
    position: "relative",
    width: 100,
    height: 100,
  },
  verticalImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#9C27B0",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  discountText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  verticalContent: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
})
