import React from "react";
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

interface CourseDetailHeaderProps {
  course: {
    title: string;
    image: any;
    instructor?: string;
    students?: number;
    duration?: string;
  };
}

export default function CourseDetailHeader({ course }: CourseDetailHeaderProps) {
  const navigation = useNavigation<any>();

  return (
    <ImageBackground
      source={
        typeof course?.image === "number"
          ? course.image // local image (require)
          : { uri: course?.image } // remote URL
      }
      style={styles.headerBackground}
      resizeMode="cover"
    >
      {/* Overlay mờ */}
      <View style={styles.overlay}>
        {/* Nút quay lại */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        {/* Icon bên phải */}
        <View style={styles.rightIcons}>
          <Ionicons name="bookmark-outline" size={22} color="#fff" style={styles.icon} />
          <Ionicons name="share-outline" size={22} color="#fff" />
        </View>
      </View>

      {/* Thông tin khóa học */}
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{course?.title}</Text>
        <Text style={styles.meta}>
          👩‍🏫 {course?.instructor || "Instructor Unknown"} • 👥 {course?.students || 0} Students
        </Text>
        {course?.duration && <Text style={styles.duration}>🕒 {course.duration}</Text>}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    width: "100%",
    height: 220,
    justifyContent: "flex-end",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 40,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  iconButton: {
    padding: 8,
  },
  rightIcons: {
    flexDirection: "row",
  },
  icon: {
    marginRight: 12,
  },
  infoContainer: {
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  meta: {
    fontSize: 14,
    color: "#ddd",
    marginTop: 4,
  },
  duration: {
    fontSize: 14,
    color: "#ddd",
    marginTop: 2,
  },
});
