import * as React from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { Link, router, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return;
    if (!emailAddress || !password) {
      Alert.alert("Error", "Please fill all the fields.");
      return;
    }

    setIsLoading(true);

    // Start sign-up process using email and password provided
    try {
      await signUp.create({
        emailAddress,
        password,
      });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      // Set 'pendingVerification' to true to display second form
      // and capture OTP code
      setPendingVerification(true);
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 "
      >
        {pendingVerification ? (
          <VerifyForm emailAddress={emailAddress} />
        ) : (
          <View className="flex-1 px-6 ">
            {/* Main */}
            <View className="flex-1 py-20">
              <View className="flex-1">
                {/* Header */}
                <View className="items-center mb-8">
                  {/* <View className="w-20 h-20 rounded-2xl items-center justify-center mb-4 bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg">
                    <Ionicons name="fitness" size={48} color="#fff" />
                  </View> */}
                  <Image
                    source={require("../../assets/fit-logo.png")}
                    className="w-24 h-24"
                  />
                  <Text className="text-3xl font-bold text-gray-900 mb-2">
                    <Text className="text-blue-600">Join</Text> Fitness Tracker
                  </Text>
                  <Text className="text-lg text-center text-gray-600">
                    Track your fitness journey and reach your goals
                  </Text>
                </View>

                <View className="bg-white shadow-sm border border-gray-100 mb-6 rounded-2xl p-6">
                  <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
                    Create Your Account
                  </Text>

                  {/* Email Input */}
                  <View className="mb-6">
                    <View className="text-sm font-medium text-gray-700 mb-2">
                      <Text>Email</Text>
                    </View>
                    <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-4 border border-gray-200">
                      <Ionicons name="mail-outline" size={20} color="#6B7280" />
                      <TextInput
                        autoCapitalize="none"
                        value={emailAddress}
                        placeholder="Enter email"
                        placeholderTextColor={"#9CA3AF"}
                        className="flex-1 ml-3 text-gray-900"
                        editable={!isLoading}
                        onChangeText={(emailAddress) =>
                          setEmailAddress(emailAddress)
                        }
                      />
                    </View>
                  </View>

                  {/* Password Input */}
                  <View className="mb-6">
                    <View className="text-sm font-medium text-gray-700 mb-2">
                      <Text>Password</Text>
                    </View>
                    <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-4 border border-gray-200">
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color="#6B7280"
                      />
                      <TextInput
                        value={password}
                        placeholder="Enter your password"
                        secureTextEntry={true}
                        placeholderTextColor={"#9CA3AF"}
                        className="flex-1 ml-3 text-gray-900"
                        onChangeText={(password) => setPassword(password)}
                        editable={!isLoading}
                      />
                    </View>
                    <Text className="text-gray-400 text-xs mt-2 ml-2">
                      By Signing up you agree to our terms and conditions
                    </Text>
                  </View>

                  {/* Sign up Button */}
                  <TouchableOpacity
                    onPress={() => onSignUpPress()}
                    disabled={isLoading}
                    className={`rounded-xl shadow-sm mb-4 py-4 ${
                      isLoading ? "bg-gray-400" : "bg-blue-600"
                    }`}
                    activeOpacity={0.8}
                  >
                    <View className="flex-row items-center justify-center">
                      {isLoading ? (
                        <Ionicons
                          name="refresh"
                          size={20}
                          color="#fff"
                          className="animate-spin mr-2"
                        />
                      ) : (
                        <Ionicons
                          name="person-add"
                          size={20}
                          color="#fff"
                          className="mr-2"
                        />
                      )}
                      <Text className="text-white font-semibold text-lg ml-2">
                        {isLoading
                          ? "Creating Account..."
                          : "Create an Account"}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>

                {/* Sign UP Link */}
                <View className="flex-row justify-center items-center mt-4">
                  <Text className="text-gray-600">
                    Already have an account?{" "}
                  </Text>
                  <Link href="/sign-in" asChild>
                    <TouchableOpacity>
                      <Text className="text-blue-600 font-semibold">
                        Sign In
                      </Text>
                    </TouchableOpacity>
                  </Link>
                </View>
              </View>
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function VerifyForm({ emailAddress }: { emailAddress: string }) {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [code, setCode] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const onVerifyPress = async () => {
    if (!isLoaded) return;
    setIsLoading(true);
    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (completeSignUp.status === "complete") {
        await setActive({ session: completeSignUp.createdSessionId });
        router.replace("/(tabs)"); // redirect to your tabs layout
      } else {
        console.error("Verification failed:", JSON.stringify(completeSignUp));
      }
    } catch (err) {
      console.error("Verification error:", JSON.stringify(err, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 px-6">
      <View className="flex-1 justify-center">
        {/* Logo and branding */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 rounded-2xl items-center justify-center mb-4 bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg">
            <Ionicons name="fitness" size={48} color="#fff" />
          </View>

          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Check Your Email
          </Text>
          <Text className="text-lg text-center text-gray-600">
            We have sent a verification code {"\n"} to {emailAddress}.
          </Text>
        </View>

        {/* Verification Form */}
        <View className="bg-white shadow-sm border border-gray-100 mb-6 rounded-2xl p-6">
          <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Enter Verification Code
          </Text>
          <View className="mb-6">
            <View className="text-sm font-medium text-gray-700 mb-2">
              <Text>Verification Code</Text>
            </View>
            <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
              <Ionicons name="key-outline" size={20} color="#6B7280" />
              <TextInput
                value={code}
                placeholder="Enter 6-digit code"
                placeholderTextColor={"#9CA3AF"}
                onChangeText={(code) => setCode(code)}
                keyboardType="number-pad"
                className="flex-1 ml-3 text-gray-900 text-center tracking-widest text-lg"
                maxLength={6}
                editable={!isLoading}
              />
            </View>
          </View>
          <TouchableOpacity
            onPress={onVerifyPress}
            disabled={isLoading}
            className={`rounded-xl shadow-sm mb-4 py-4 ${
              isLoading ? "bg-gray-400" : "bg-green-600"
            }`}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center text-white">
              {isLoading ? (
                <Ionicons
                  name="refresh"
                  size={20}
                  color="#0000ff"
                  className="animate-spin"
                />
              ) : (
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
              )}
              <Text className="text-white font-semibold text-lg ml-2">
                {isLoading ? "Verifying Email..." : "Verify Email"}
              </Text>
            </View>
          </TouchableOpacity>

          {/* REsend Code */}
          <View className="flex-row justify-center items-center mt-4">
            <Text className="text-gray-600">Didn't receive the code? </Text>
            <TouchableOpacity
              onPress={() => {
                setIsLoading(true);
                signUp
                  .prepareEmailAddressVerification({
                    strategy: "email_code",
                  })
                  .then(() => {
                    setIsLoading(false);
                  })
                  .catch((err) => {
                    setIsLoading(false);
                    console.error(JSON.stringify(err, null, 2));
                  });
              }}
              disabled={isLoading}
            >
              <Text className="text-blue-600 font-semibold">Resend Code</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {/* Footer */}

      <View>
        <Text className="text-center text-gray-500 text-sm">
          &copy; 2024 Fitness Tracker. All rights reserved.
        </Text>
      </View>
    </View>
  );
}
