import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface StatItem {
  label: string
  value: number
  onPress?: () => void
}

export default function StatsSection({ stats }: { stats: StatItem[] }) {
  return (
    <View style={styles.container}>
      {stats.map((stat) => (
        <TouchableOpacity key={stat.label} style={styles.statItem} onPress={stat.onPress} disabled={!stat.onPress}>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
    marginBottom: 16,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#999",
  },
})
