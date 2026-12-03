import { StyleSheet, Text, View } from "react-native"

export default function UserInfo({ name, role, email }: { name: string; role: string; email: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 24,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },
  role: {
    fontSize: 14,
    color: "#999",
  },
  email: {
    fontSize: 13,
    color: "#00BCD4",
    marginTop: 4,
  },
})
