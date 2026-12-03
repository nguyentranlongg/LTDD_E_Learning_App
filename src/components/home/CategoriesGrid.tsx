import { View, StyleSheet } from "react-native";
import CategoryCard from "./CategoryCard";
import { CATEGORIES } from "../../utils/course";

interface CategoriesGridProps {
  columns: number; // 2 trên điện thoại, 3 hoặc 6 trên tablet / màn ngang
  onSelect: (category: string) => void;
}

export default function CategoriesGrid({ columns, onSelect }: CategoriesGridProps) {
  const gap = 12;
  const width = `${(100 - (columns - 1) * 2.5) / columns}%` as const;

  return (
    <View style={[styles.container, { rowGap: gap }]}>
      {CATEGORIES.map((category) => (
        <CategoryCard
          key={category.id}
          name={category.name}
          icon={category.icon}
          color={category.color}
          width={width}
          onPress={() => onSelect(category.name)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 12,
  },
});
