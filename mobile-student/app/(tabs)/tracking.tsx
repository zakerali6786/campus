import { View, Text } from "react-native";

export default function TrackingScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f2f2f2",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Live Bus Tracking
      </Text>
    </View>
  );
}