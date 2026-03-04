import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Notifications() {

  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#f2f2f2", paddingTop: 50 }}>

      {/* HEADER */}
      <View style={{ flexDirection: "row", alignItems: "center", padding: 20 }}>

        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} />
        </TouchableOpacity>

        <Text style={{ fontSize: 24, fontWeight: "700", marginLeft: 10 }}>
          Notification
        </Text>

      </View>


      <ScrollView style={{ paddingHorizontal: 20 }}>

        <Text style={{ color: "gray", marginTop: 10 }}>Now</Text>

        <View style={{ marginTop: 10 }}>
          <Text style={{ fontWeight: "700" }}>Bus arriving in 5 min</Text>
          <Text>
            The bus for your journey from ok nagar to sindoli will arrive in 5 minutes.
          </Text>
        </View>


        <View style={{ marginTop: 20 }}>
          <Text>
            Bus route 123 experiencing delay due to road construction.
          </Text>
        </View>


        <Text style={{ color: "gray", marginTop: 30 }}>Yesterday</Text>

        <View style={{ marginTop: 10 }}>
          <Text>
            Your next bus to new shahupuri is scheduled to depart in 15 minutes.
          </Text>
        </View>


        <Text style={{ color: "gray", marginTop: 30 }}>Last week</Text>

        <View style={{ marginTop: 10 }}>
          <Text>
            Bus route 1443 experiencing delay due to road construction.
          </Text>
        </View>

      </ScrollView>

    </View>
  );
}