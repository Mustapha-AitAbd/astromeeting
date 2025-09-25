"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import Slider from "@react-native-community/slider"

export default function ProfileCompleteScreen() {
  const navigation = useNavigation()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    placeOfBirth: "",
    gender: "",
    minAge: 18,
    maxAge: 35,
    maxDistance: 50,
  })

  const handleSubmit = () => {
    console.log("Profile data:", formData)
    navigation.navigate("Home")
  }

  const handleLocationPress = () => {
    Alert.alert("Location", "Location picker would open here")
  }

  const handlePhotoPress = () => {
    Alert.alert("Photo", "Photo picker would open here")
  }

  const handleGenderPress = () => {
    Alert.alert("Gender", "Gender selector would open here")
  }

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
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#374151" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Complete your profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Scrollable Content */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Profile Photo */}
            <View style={styles.photoSection}>
              <TouchableOpacity style={styles.photoButton} onPress={handlePhotoPress}>
                <Ionicons name="camera" size={32} color="#9CA3AF" />
              </TouchableOpacity>
              <TouchableOpacity onPress={handlePhotoPress}>
                <Text style={styles.photoButtonText}>Add a photo</Text>
              </TouchableOpacity>
            </View>

            {/* Name Fields */}
            <View style={styles.nameSection}>
              <View style={styles.nameRow}>
                <View style={styles.nameField}>
                  <Text style={styles.label}>First Name</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.firstName}
                    onChangeText={(text) => setFormData({ ...formData, firstName: text })}
                    placeholder="Your first name"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
                <View style={styles.nameField}>
                  <Text style={styles.label}>Last Name</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.lastName}
                    onChangeText={(text) => setFormData({ ...formData, lastName: text })}
                    placeholder="Your last name"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>
            </View>

            {/* Date of Birth */}
            <View style={styles.section}>
              <Text style={styles.label}>Date of Birth</Text>
              <TextInput
                style={styles.input}
                value={formData.dateOfBirth}
                onChangeText={(text) => setFormData({ ...formData, dateOfBirth: text })}
                placeholder="MM/DD/YYYY"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            {/* Place of Birth */}
            <View style={styles.section}>
              <Text style={styles.label}>Place of Birth</Text>
              <TouchableOpacity style={styles.locationInput} onPress={handleLocationPress}>
                <Ionicons name="location" size={20} color="#9CA3AF" />
                <Text style={[styles.locationText, !formData.placeOfBirth && styles.placeholder]}>
                  {formData.placeOfBirth || "Search for a city..."}
                </Text>
              </TouchableOpacity>
              <Text style={styles.helperText}>We'll use this to calculate distance</Text>
            </View>

            {/* Gender */}
            <View style={styles.section}>
              <Text style={styles.label}>Gender</Text>
              <TouchableOpacity style={styles.selectInput} onPress={handleGenderPress}>
                <Text style={[styles.selectText, !formData.gender && styles.placeholder]}>
                  {formData.gender || "Select your gender"}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            </View>

            {/* Age Preferences */}
            <View style={styles.section}>
              <Text style={styles.label}>Age Preferences</Text>

              <View style={styles.sliderSection}>
                <View style={styles.sliderHeader}>
                  <Text style={styles.sliderLabel}>Minimum age</Text>
                  <Text style={styles.sliderValue}>{formData.minAge} years</Text>
                </View>
                <Slider
                  style={styles.slider}
                  minimumValue={18}
                  maximumValue={60}
                  value={formData.minAge}
                  onValueChange={(value) => setFormData({ ...formData, minAge: Math.round(value) })}
                  minimumTrackTintColor="#B794F6"
                  maximumTrackTintColor="#E5E7EB"
                  thumbStyle={styles.sliderThumb}
                />
              </View>

              <View style={styles.sliderSection}>
                <View style={styles.sliderHeader}>
                  <Text style={styles.sliderLabel}>Maximum age</Text>
                  <Text style={styles.sliderValue}>{formData.maxAge} years</Text>
                </View>
                <Slider
                  style={styles.slider}
                  minimumValue={18}
                  maximumValue={60}
                  value={formData.maxAge}
                  onValueChange={(value) => setFormData({ ...formData, maxAge: Math.round(value) })}
                  minimumTrackTintColor="#B794F6"
                  maximumTrackTintColor="#E5E7EB"
                  thumbStyle={styles.sliderThumb}
                />
              </View>
            </View>

            {/* Distance Preference */}
            <View style={styles.section}>
              <View style={styles.sliderHeader}>
                <Text style={styles.label}>Maximum distance</Text>
                <Text style={styles.sliderValue}>{formData.maxDistance} km</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={100}
                value={formData.maxDistance}
                onValueChange={(value) => setFormData({ ...formData, maxDistance: Math.round(value) })}
                minimumTrackTintColor="#B794F6"
                maximumTrackTintColor="#E5E7EB"
                thumbStyle={styles.sliderThumb}
              />
              <Text style={styles.helperText}>People within {formData.maxDistance} km radius</Text>
            </View>
          </View>
        </ScrollView>

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.continueButton} onPress={handleSubmit}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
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
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  headerSpacer: {
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  photoSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  photoButton: {
    width: 128,
    height: 128,
    backgroundColor: "#F3F4F6",
    borderRadius: 64,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderStyle: "dashed",
    marginBottom: 16,
  },
  photoButtonText: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  nameSection: {
    marginBottom: 24,
  },
  nameRow: {
    flexDirection: "row",
    gap: 16,
  },
  nameField: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#1F2937",
    backgroundColor: "white",
  },
  locationInput: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "white",
  },
  locationText: {
    fontSize: 16,
    color: "#1F2937",
    flex: 1,
  },
  selectInput: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
  },
  selectText: {
    fontSize: 16,
    color: "#1F2937",
  },
  placeholder: {
    color: "#9CA3AF",
  },
  helperText: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  sliderSection: {
    marginBottom: 16,
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sliderLabel: {
    fontSize: 14,
    color: "#6B7280",
  },
  sliderValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1F2937",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  sliderThumb: {
    backgroundColor: "#B794F6",
    width: 20,
    height: 20,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  continueButton: {
    backgroundColor: "#B794F6",
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
})
