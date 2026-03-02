import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { AuthContext } from "../../context/AuthContext";

export default function TrackingScreen() {
  const { user, logout, loading } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f2f2f2",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f2f2f2",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        Live Bus Tracking
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 20 }}>
        Welcome {user?.name || "User"}
      </Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: "#f4a261",
          paddingVertical: 12,
          paddingHorizontal: 25,
          borderRadius: 10,
        }}
      >
        <Text style={{ fontWeight: "bold" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}