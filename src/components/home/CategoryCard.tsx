import { Text, StyleSheet, TouchableOpacity, DimensionValue } from "react-native";

interface CategoryCardProps {
  name: string;
  icon: string;
  color: string;
  width: DimensionValue;
  onPress: () => void;
}

export default function CategoryCard({ name, icon, color, width, onPress }: CategoryCardProps) {
  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: color, width }]} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 28,
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});
