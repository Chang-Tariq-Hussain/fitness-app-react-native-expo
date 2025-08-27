import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Page() {
  const { signOut } = useAuth();
  const onSignOutPress = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => signOut(),
      },
    ]);
  };
  return (
    <SafeAreaView className="flex flex-1">
      <Text className="text-red-500">Profiles</Text>
      <View className="mt-4 px-4">
        <TouchableOpacity
          className="rounded-xl bg-red-600 py-4"
          onPress={() => onSignOutPress()}
        >
          <View className="flex-row items-center justify-center">
            <Ionicons
              name="log-out-outline"
              size={20}
              color="#fff"
              className="mr-2"
            />
            <Text className="text-white font-semibold text-lg ml-2">
              Sign Out
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
