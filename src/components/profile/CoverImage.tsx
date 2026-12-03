import { Image, StyleSheet, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { getImageSource } from "../../utils/image";

export default function CoverImage({ avatar }: { avatar: string }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/workspace-with-keyboard-and-laptop.png")}
        style={styles.coverImage}
      />
      {/* Ảnh đại diện phóng to dần khi vào màn hình */}
      <Animated.View entering={ZoomIn.duration(500)} style={styles.avatarContainer}>
        <Image source={getImageSource(avatar)} style={styles.avatar} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 16,
  },
  coverImage: {
    width: "100%",
    height: 180,
  },
  avatarContainer: {
    marginTop: -60,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#fff",
  },
});
