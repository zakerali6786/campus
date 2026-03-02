import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { AuthContext } from "../../context/AuthContext";

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useContext(AuthContext);

  const [admissionNumber, setAdmissionNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Admission:", admissionNumber);
      console.log("Password:", password);

      await login(admissionNumber.trim(), password.trim());
    } catch (err: any) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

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
          <View>
            {/* Header */}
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
              <Text
                style={{ fontSize: 26, fontWeight: "700", marginBottom: 20 }}
              >
                Login
              </Text>

              <TextInput
                placeholder="Admission Number"
                value={admissionNumber}
                onChangeText={setAdmissionNumber}
                style={{
                  backgroundColor: "#d9d9d9",
                  borderRadius: 20,
                  padding: 16,
                  marginBottom: 15,
                }}
              />

              <TextInput
                placeholder="Roll Number"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={{
                  backgroundColor: "#d9d9d9",
                  borderRadius: 20,
                  padding: 16,
                }}
              />

              {error ? (
                <Text style={{ color: "red", marginTop: 10 }}>{error}</Text>
              ) : null}

              <TouchableOpacity
                onPress={() => router.push("/(auth)/forgot-password")}
                style={{ marginTop: 10 }}
              >
                <Text style={{ fontSize: 12 }}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleLogin}
                style={{
                  backgroundColor: "#f4a261",
                  padding: 16,
                  borderRadius: 12,
                  alignItems: "center",
                  marginTop: 30,
                }}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="black" />
                ) : (
                  <Text style={{ fontWeight: "700", fontSize: 16 }}>
                    Login
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          <Image
            source={require("../../assets/images/bus.png")}
            style={{
              width: "100%",
              height: 250,
              resizeMode: "contain",
              marginBottom: 20,
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}