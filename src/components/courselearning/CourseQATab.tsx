import { View, Text, StyleSheet } from "react-native"

export default function CourseQATab() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Q&A</Text>
      <Text style={styles.question}>❓ How do I conduct a user interview?</Text>
      <Text style={styles.answer}>
        💬 Prepare open-ended questions and focus on user needs, not solutions.
      </Text>
      <Text style={styles.question}>❓ What’s the best UX prototyping tool?</Text>
      <Text style={styles.answer}>
        💬 Tools like Figma and Adobe XD are great for both beginners and pros.
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  question: { fontSize: 16, fontWeight: "600", marginTop: 10 },
  answer: { fontSize: 15, color: "#555", marginLeft: 10 },
})
