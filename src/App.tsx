import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StatusBar } from "expo-status-bar"

// Import screens
import WelcomeScreen from "./screens/WelcomeScreen"
import SignupScreen from "./screens/SignupScreen"
import LoginScreen from "./screens/LoginScreen"
import PhoneSignupScreen from "./screens/PhoneSignupScreen"
import VerificationScreen from "./screens/VerificationScreen"
import ProfileCompleteScreen from "./screens/ProfileCompleteScreen"
import HomeScreen from "./screens/HomeScreen"

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="PhoneSignup" component={PhoneSignupScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />
        <Stack.Screen name="ProfileComplete" component={ProfileCompleteScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
