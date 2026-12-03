import { View, Text, StyleSheet } from "react-native"

export default function CourseProjectsTab() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Projects</Text>
      <Text style={styles.text}>🎯 Redesign a Login Page</Text>
      <Text style={styles.text}>🎯 Create a User Flow for Signup</Text>
      <Text style={styles.text}>🎯 Prototype a Mobile App Dashboard</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  text: { fontSize: 16, marginBottom: 8 },
})
