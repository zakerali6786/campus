import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [admission, setAdmission] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      <View style={{ flex: 1, paddingHorizontal: 24 }}>
        {/* Header */}
        <View style={{ flexDirection: "row", marginTop: 20 }}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={{ width: 60, height: 60 }}
          />
          <View style={{ marginLeft: 12 }}>
            <Text style={{ fontSize: 20, fontWeight: "700" }}>
              CBIT BUS LOCATION TRACKER
            </Text>
            <Text style={{ fontSize: 12, color: "#f4a261", marginTop: 4 }}>
              LIVE LOCATION OF YOUR BUS!
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 40 }}>
          <Text style={{ fontSize: 24, fontWeight: "700" }}>
            Forgot your Password?
          </Text>

          <Text style={{ marginTop: 10, color: "#555" }}>
            Please enter your admission number and your connected email
            address.
          </Text>

          <Text style={{ marginTop: 30, fontSize: 12, letterSpacing: 2 }}>
            ENTER EMAIL ADDRESS:
          </Text>

          <TextInput
            placeholder="something@somemail.com"
            value={email}
            onChangeText={setEmail}
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: 20,
              padding: 16,
              marginTop: 8,
            }}
          />

          <Text style={{ marginTop: 20, fontSize: 12, letterSpacing: 2 }}>
            ADMISSION NUMBER:
          </Text>

          <TextInput
            placeholder="XXXXXXX"
            value={admission}
            onChangeText={setAdmission}
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: 20,
              padding: 16,
              marginTop: 8,
            }}
          />

          <TouchableOpacity
            onPress={() => router.push("/(auth)/otp")}
            style={{
              backgroundColor: "#f4a261",
              padding: 16,
              borderRadius: 12,
              alignItems: "center",
              marginTop: 40,
            }}
          >
            <Text style={{ fontWeight: "700" }}>Send Reset Info</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}