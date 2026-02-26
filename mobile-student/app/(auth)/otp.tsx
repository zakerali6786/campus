import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function OTPScreen() {
  const [otp, setOtp] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      <View style={{ padding: 24 }}>
        <Text style={{ fontSize: 24, fontWeight: "700" }}>
          Enter your OTP!
        </Text>

        <Text style={{ marginTop: 10, color: "#555" }}>
          Do not share your OTP details with unknown people.
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 40,
          }}
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <View
              key={index}
              style={{
                width: 45,
                height: 55,
                borderWidth: 2,
                borderRadius: 12,
              }}
            />
          ))}
        </View>

        <TouchableOpacity
          style={{
            backgroundColor: "#f4a261",
            padding: 16,
            borderRadius: 12,
            alignItems: "center",
            marginTop: 40,
          }}
        >
          <Text style={{ fontWeight: "700" }}>CHECK OTP</Text>
        </TouchableOpacity>

        <Text style={{ marginTop: 20, textAlign: "center" }}>
          Resend OTP?
        </Text>
      </View>
    </SafeAreaView>
  );
}