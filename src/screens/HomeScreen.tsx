"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image, Dimensions } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import CancerZodiacIcon from "../components/CancerZodiacIcon"

const { width } = Dimensions.get("window")

export default function HomeScreen() {
  const navigation = useNavigation()
  const [currentUser] = useState({
    name: "Sarah",
    age: 25,
    distance: "2 km",
    bio: "Passionate about travel and photography. I love discovering new places and meeting interesting people.",
    images: ["https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop"],
  })

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>17:16</Text>
          <View style={styles.statusRight}>
            <View style={styles.statusIcon} />
            <View style={[styles.statusIcon, { opacity: 0.6 }]} />
            <View style={styles.batteryContainer}>
              <Text style={styles.batteryText}>75</Text>
            </View>
          </View>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="person" size={24} color="#6B7280" />
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <CancerZodiacIcon size={24} color="#B794F6" />
            <Text style={styles.logoText}>astromeeting</Text>
          </View>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="chatbubble" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Main Card Area */}
        <View style={styles.cardArea}>
          <View style={styles.card}>
            {/* Image */}
            <View style={styles.imageContainer}>
              <Image source={{ uri: currentUser.images[0] }} style={styles.cardImage} resizeMode="cover" />
              {/* Gradient Overlay */}
              <View style={styles.gradientOverlay} />

              {/* User Info Overlay */}
              <View style={styles.userInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.userName}>{currentUser.name}</Text>
                  <Text style={styles.userAge}>{currentUser.age}</Text>
                </View>
                <Text style={styles.userDistance}>{currentUser.distance}</Text>
                <Text style={styles.userBio} numberOfLines={3}>
                  {currentUser.bio}
                </Text>
              </View>

              {/* Info Button */}
              <TouchableOpacity style={styles.infoButton}>
                <Ionicons name="information" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {/* Pass Button */}
            <TouchableOpacity style={styles.passButton}>
              <Ionicons name="close" size={32} color="#6B7280" />
            </TouchableOpacity>

            {/* Super Like Button */}
            <TouchableOpacity style={styles.superLikeButton}>
              <Ionicons name="star" size={24} color="white" />
            </TouchableOpacity>

            {/* Like Button */}
            <TouchableOpacity style={styles.likeButton}>
              <Ionicons name="heart" size={32} color="#10B981" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navButton}>
            <CancerZodiacIcon size={24} color="#B794F6" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Ionicons name="star" size={24} color="#9CA3AF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Ionicons name="chatbubble" size={24} color="#9CA3AF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Ionicons name="person" size={24} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  safeArea: {
    flex: 1,
  },
  statusBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 8,
    height: 48,
    backgroundColor: "white",
  },
  statusTime: {
    color: "#1F2937",
    fontSize: 14,
    fontWeight: "600",
  },
  statusRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statusIcon: {
    width: 16,
    height: 16,
    backgroundColor: "#D1D5DB",
    borderRadius: 2,
  },
  batteryContainer: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  batteryText: {
    color: "#1F2937",
    fontSize: 12,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1F2937",
  },
  cardArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  card: {
    width: width - 48,
    maxWidth: 350,
    height: 500,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  imageContainer: {
    flex: 1,
    position: "relative",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "transparent",
    background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
  },
  userInfo: {
    position: "absolute",
    bottom: 24,
    left: 24,
    right: 24,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  userAge: {
    fontSize: 20,
    color: "white",
  },
  userDistance: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: 12,
  },
  userBio: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 20,
  },
  infoButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
    marginTop: 32,
  },
  passButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  superLikeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  likeButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
})
