import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";
import { Button, Paragraph, XStack, YStack } from "tamagui";
import { CATEGORIES } from "../../utils/course";
import { CourseSort } from "../../navigation/types";
import { colors } from "../../theme/colors";

export const SORT_OPTIONS: { id: CourseSort; label: string }[] = [
  { id: "popular", label: "Most popular" },
  { id: "rating", label: "Top rated" },
  { id: "price", label: "Lowest price" },
  { id: "bestseller", label: "Best seller" },
];

interface FilterPanelProps {
  category: string | null;
  sort: CourseSort;
  onCategoryChange: (c: string | null) => void;
  onSortChange: (s: CourseSort) => void;
}

// Một nút dạng "chip" (Tamagui Button)
function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Button
      size="sm"
      rounded="$10"
      bg={active ? colors.primary : colors.background}
      color={active ? colors.white : colors.text}
      borderWidth={0}
      onPress={onPress}
    >
      {label}
    </Button>
  );
}

// Bảng lọc xuất hiện / biến mất có animation trượt
export default function FilterPanel({ category, sort, onCategoryChange, onSortChange }: FilterPanelProps) {
  return (
    <Animated.View entering={FadeInUp.duration(250)} exiting={FadeOutUp.duration(200)}>
      <YStack px="$4" pb="$3" gap="$2" borderBottomWidth={1} borderColor={colors.border}>
        <Paragraph fontWeight="700" color={colors.text}>
          Category
        </Paragraph>
        <XStack flexWrap="wrap" gap="$2">
          <Chip label="All" active={category === null} onPress={() => onCategoryChange(null)} />
          {CATEGORIES.map((c) => (
            <Chip
              key={c.id}
              label={`${c.icon} ${c.name}`}
              active={category === c.name}
              onPress={() => onCategoryChange(c.name)}
            />
          ))}
        </XStack>
        <Paragraph fontWeight="700" color={colors.text} mt="$2">
          Sort by
        </Paragraph>
        <XStack flexWrap="wrap" gap="$2">
          {SORT_OPTIONS.map((o) => (
            <Chip key={o.id} label={o.label} active={sort === o.id} onPress={() => onSortChange(o.id)} />
          ))}
        </XStack>
      </YStack>
    </Animated.View>
  );
}
