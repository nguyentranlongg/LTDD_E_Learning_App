import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ShoppingCart, Heart } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface HeaderProps {
  name: string;
  cartCount: number;
  onCartPress: () => void;
  onWishlistPress: () => void;
}

export default function Header({ name, cartCount, onCartPress, onWishlistPress }: HeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.greeting}>Hello, {name.split(" ")[0]}!</Text>
        <Text style={styles.subtitle}>What do you want to learn today?</Text>
      </View>
      <View style={styles.icons}>
        <TouchableOpacity onPress={onCartPress}>
          <ShoppingCart size={24} color="#fff" />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={{ marginLeft: 16 }} onPress={onWishlistPress}>
          <Heart size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#00BCD4",
    paddingHorizontal: 16,
    paddingBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greeting: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.9,
  },
  icons: {
    flexDirection: "row",
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -8,
    backgroundColor: "#E74C3C",
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
});
