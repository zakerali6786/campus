import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            paddingHorizontal: 24,
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <View>
            <View style={{ flexDirection: "row", marginTop: 20 }}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={{ width: 60, height: 60, resizeMode: "contain" }}
              />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 20, fontWeight: "700" }}>
                  CBIT BUS
                </Text>
                <Text style={{ fontSize: 20, fontWeight: "700" }}>
                  LOCATION TRACKER
                </Text>
                <Text style={{ fontSize: 12, color: "#f4a261", marginTop: 4 }}>
                  LIVE LOCATION OF YOUR BUS!
                </Text>
              </View>
            </View>

            {/* Form */}
            <View style={{ marginTop: 50 }}>
              <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 20 }}>
                Login
              </Text>

              <TextInput
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
                style={{
                  backgroundColor: "#d9d9d9",
                  borderRadius: 20,
                  padding: 16,
                  marginBottom: 15,
                }}
              />

              <TextInput
                placeholder="Enter Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={{
                  backgroundColor: "#d9d9d9",
                  borderRadius: 20,
                  padding: 16,
                }}
              />

              <TouchableOpacity
                onPress={() => router.push("/(auth)/forgot-password")}
                style={{ marginTop: 10 }}
              >
                <Text style={{ fontSize: 12 }}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.replace("/tracking")}
                style={{
                  backgroundColor: "#f4a261",
                  padding: 16,
                  borderRadius: 12,
                  alignItems: "center",
                  marginTop: 30,
                }}
              >
                <Text style={{ fontWeight: "700", fontSize: 16 }}>
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Bus */}
          <Image
            source={require("../../assets/images/bus.png")}
            style={{
              width: "100%",
              height: 800,
              resizeMode: "contain",
              marginBottom: 20,
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}