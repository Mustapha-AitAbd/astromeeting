"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"

export default function VerificationScreen() {
  const navigation = useNavigation()
  const [code, setCode] = useState(["3", "2", "8", "8", "7", "3"])

  const handleSubmit = () => {
    navigation.navigate("ProfileComplete")
  }

  const handleResend = () => {
    console.log("Resending code...")
  }

  const KeypadButton = ({ number, letters, onPress }) => (
    <TouchableOpacity style={styles.keypadButton} onPress={() => onPress(number)}>
      <Text style={styles.keypadNumber}>{number}</Text>
      {letters && <Text style={styles.keypadLetters}>{letters}</Text>}
    </TouchableOpacity>
  )

  const handleKeypadPress = (digit) => {
    // Handle keypad input logic here
    console.log("Pressed:", digit)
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
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Enter your code</Text>
            <Text style={styles.phoneNumber}>212708255591</Text>
          </View>

          {/* Code Input Display */}
          <View style={styles.codeContainer}>
            <View style={styles.codeInputs}>
              {code.map((digit, index) => (
                <View key={index} style={styles.codeInput}>
                  <Text style={styles.codeDigit}>{digit}</Text>
                  <View style={styles.codeUnderline} />
                </View>
              ))}
            </View>

            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive anything? Don't worry, try again.</Text>
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendLink}>Resend</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.spacer} />

          {/* Continue Button */}
          <TouchableOpacity style={styles.continueButton} onPress={handleSubmit}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>

        {/* Keypad */}
        <View style={styles.keypadContainer}>
          <View style={styles.keypadHeader}>
            <Text style={styles.keypadHeaderText}>From Messages</Text>
            <Text style={styles.keypadHeaderText}>328873</Text>
          </View>

          <View style={styles.keypadGrid}>
            <KeypadButton number="1" onPress={handleKeypadPress} />
            <KeypadButton number="2" letters="ABC" onPress={handleKeypadPress} />
            <KeypadButton number="3" letters="DEF" onPress={handleKeypadPress} />
            <KeypadButton number="4" letters="GHI" onPress={handleKeypadPress} />
            <KeypadButton number="5" letters="JKL" onPress={handleKeypadPress} />
            <KeypadButton number="6" letters="MNO" onPress={handleKeypadPress} />
            <KeypadButton number="7" letters="PQRS" onPress={handleKeypadPress} />
            <KeypadButton number="8" letters="TUV" onPress={handleKeypadPress} />
            <KeypadButton number="9" letters="WXYZ" onPress={handleKeypadPress} />
          </View>

          <View style={styles.keypadBottomRow}>
            <KeypadButton number="0" onPress={handleKeypadPress} />
          </View>

          <View style={styles.keypadGlobe}>
            <TouchableOpacity style={styles.globeButton}>
              <Text style={styles.globeText}>🌐</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Indicator */}
        <View style={styles.bottomIndicator} />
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
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  titleContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 16,
  },
  phoneNumber: {
    fontSize: 16,
    color: "#6B7280",
  },
  codeContainer: {
    marginBottom: 32,
  },
  codeInputs: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 24,
  },
  codeInput: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  codeDigit: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
  },
  codeUnderline: {
    position: "absolute",
    bottom: 0,
    width: 48,
    height: 2,
    backgroundColor: "#D1D5DB",
  },
  resendContainer: {
    alignItems: "center",
  },
  resendText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    textAlign: "center",
  },
  resendLink: {
    fontSize: 14,
    color: "#3B82F6",
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  spacer: {
    flex: 1,
  },
  continueButton: {
    backgroundColor: "#B794F6",
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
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
  keypadContainer: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  keypadHeader: {
    alignItems: "center",
    marginBottom: 16,
  },
  keypadHeaderText: {
    fontSize: 14,
    color: "#6B7280",
  },
  keypadGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  keypadButton: {
    width: "30%",
    height: 48,
    backgroundColor: "white",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  keypadNumber: {
    fontSize: 20,
    fontWeight: "500",
    color: "#1F2937",
  },
  keypadLetters: {
    fontSize: 12,
    color: "#6B7280",
  },
  keypadBottomRow: {
    alignItems: "center",
    marginBottom: 12,
  },
  keypadGlobe: {
    alignItems: "center",
  },
  globeButton: {
    width: 32,
    height: 32,
    backgroundColor: "#D1D5DB",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  globeText: {
    fontSize: 16,
  },
  bottomIndicator: {
    width: 128,
    height: 4,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 8,
  },
})
