import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"
import CancerZodiacIcon from "../components/CancerZodiacIcon"

export default function LoginScreen() {
  const navigation = useNavigation()

  return (
    <LinearGradient colors={["#B794F6", "#9F7AEA", "#805AD5"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>17:13</Text>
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
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>App Store</Text>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <CancerZodiacIcon size={32} color="#805AD5" />
            </View>
            <Text style={styles.logoText}>AstroMeeting</Text>
          </View>

          {/* Legal Text */}
          <View style={styles.legalContainer}>
            <Text style={styles.legalText}>
              By tapping "Create Account" or "Sign In" you agree to our{" "}
              <Text style={styles.legalLink}>Terms of Service</Text>. To learn more about how we use your data, see our{" "}
              <Text style={styles.legalLink}>Privacy Policy</Text> and our{" "}
              <Text style={styles.legalLink}>Cookie Policy</Text>.
            </Text>
          </View>

          {/* Login Options */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button}>
              <Ionicons name="logo-apple" size={20} color="#1A202C" />
              <Text style={styles.buttonText}>Sign in with Apple</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}>
              <Ionicons name="logo-facebook" size={20} color="#1A202C" />
              <Text style={styles.buttonText}>Sign in with Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("PhoneSignup")}>
              <Ionicons name="call" size={20} color="#1A202C" />
              <Text style={styles.buttonText}>Sign in with phone number</Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <TouchableOpacity style={styles.signupLink} onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.signupText}>Don't have an account? Sign up</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Indicator */}
        <View style={styles.bottomIndicator} />
      </SafeAreaView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    color: "white",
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
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 2,
  },
  batteryContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  batteryText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTitle: {
    color: "white",
    fontSize: 14,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 64,
    gap: 12,
  },
  logoIcon: {
    width: 48,
    height: 48,
    backgroundColor: "white",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    letterSpacing: -0.5,
  },
  legalContainer: {
    marginBottom: 48,
    paddingHorizontal: 16,
  },
  legalText: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  legalLink: {
    textDecorationLine: "underline",
    fontWeight: "500",
  },
  buttonContainer: {
    width: "100%",
    gap: 16,
  },
  button: {
    backgroundColor: "white",
    height: 56,
    borderRadius: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: "#1A202C",
    fontSize: 18,
    fontWeight: "600",
  },
  signupLink: {
    marginTop: 32,
  },
  signupText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  bottomIndicator: {
    width: 128,
    height: 4,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 32,
  },
})
