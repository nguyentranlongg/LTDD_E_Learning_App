import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { Button, TextArea, YStack } from "tamagui"
import { Course } from "../../types"
import { useAppDispatch, useAppSelector } from "../../store"
import { addReview } from "../../store/courseSlice"
import { colors } from "../../theme/colors"

function Stars({ value, size = 14, onChange }: { value: number; size?: number; onChange?: (v: number) => void }) {
  return (
    <View style={{ flexDirection: "row", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <TouchableOpacity key={i} disabled={!onChange} onPress={() => onChange?.(i)}>
          <Ionicons name={i <= Math.round(value) ? "star" : "star-outline"} size={size} color="#FFB800" />
        </TouchableOpacity>
      ))}
    </View>
  )
}

export default function CourseReviewTab({ course, canReview }: { course: Course; canReview: boolean }) {
  const dispatch = useAppDispatch()
  const user = useAppSelector((s) => s.auth.user)!
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [sending, setSending] = useState(false)

  const alreadyReviewed = course.reviews.some((r) => r.name === user.name)

  const submit = async () => {
    if (!comment.trim()) return
    setSending(true)
    const result = await dispatch(
      addReview({ courseId: course.id, review: { name: user.name, rating, comment: comment.trim() } })
    )
    setSending(false)
    if (addReview.rejected.match(result)) {
      Alert.alert("Error", result.payload ?? "Could not send review")
    } else {
      setComment("")
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.bigRating}>{course.rating.toFixed(1)}</Text>
        <View>
          <Stars value={course.rating} size={18} />
          <Text style={styles.count}>{course.reviewCount} reviews</Text>
        </View>
      </View>

      {/* Form đánh giá (Tamagui): chỉ hiện khi đã mua khóa học và chưa đánh giá */}
      {canReview && !alreadyReviewed && (
        <YStack gap="$2" p="$3" mb="$3" rounded="$4" bg={colors.background}>
          <Text style={styles.sectionTitle}>Write a review</Text>
          <Stars value={rating} size={26} onChange={setRating} />
          <TextArea
            value={comment}
            onChangeText={setComment}
            placeholder="Share your experience..."
            bg={colors.white}
            color={colors.text}
            numberOfLines={3}
          />
          <Button
            bg={colors.primary}
            color={colors.white}
            disabled={sending || !comment.trim()}
            opacity={sending || !comment.trim() ? 0.6 : 1}
            onPress={submit}
          >
            {sending ? "Sending..." : "Submit review"}
          </Button>
        </YStack>
      )}

      <Text style={styles.sectionTitle}>Student Reviews</Text>
      {course.reviews.map((r) => (
        <View key={r.id} style={styles.reviewItem}>
          <View style={styles.reviewHeader}>
            <Text style={styles.reviewer}>{r.name}</Text>
            <Stars value={r.rating} />
          </View>
          <Text style={styles.comment}>{r.comment}</Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 16,
  },
  bigRating: {
    fontSize: 40,
    fontWeight: "800",
    color: "#333",
  },
  count: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },
  reviewItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reviewer: {
    fontWeight: "600",
    color: "#06B6D4",
  },
  comment: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
})
