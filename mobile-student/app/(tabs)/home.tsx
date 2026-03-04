import { View, Text, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View
          style={{
            backgroundColor: "#e0b15c",
            padding: 20,
            paddingTop: 40,
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: "600" }}>
            Welcome <Text style={{ fontWeight: "800" }}>PRATEEK!</Text>
          </Text>

          <Text style={{ marginTop: 5 }}>160123733103</Text>

          <Text style={{ marginTop: 15 }}>Going somewhere else?</Text>

          <View
            style={{
              flexDirection: "row",
              backgroundColor: "white",
              borderRadius: 25,
              marginTop: 10,
              paddingHorizontal: 15,
              alignItems: "center",
            }}
          >
            <Ionicons name="search" size={20} color="gray" />

            <TextInput
              placeholder="Search stop or bus"
              style={{ marginLeft: 10, flex: 1 }}
            />
          </View>
        </View>

        {/* DAILY TRIP */}
        <View
          style={{
            backgroundColor: "#e8e8e8",
            margin: 20,
            borderRadius: 25,
            padding: 20,
          }}
        >
          <Text style={{ color: "gray" }}>Daily Trip:</Text>

          <Text style={{ fontSize: 20, marginTop: 10 }}>
            Mehdipatnam 📍
          </Text>

          <Text style={{ marginVertical: 10 }}>
            .....................................
          </Text>

          <Text>Chaitanya Bharathi Institute of Technology</Text>

          <Text style={{ marginTop: 15, fontWeight: "bold", fontSize: 18 }}>
            BUS Number: 18
          </Text>
        </View>

        {/* HISTORY + STREAK */}
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 20,
            justifyContent: "space-between",
          }}
        >
          {/* HISTORY */}
          <TouchableOpacity
            style={{
              backgroundColor: "#e8e8e8",
              borderRadius: 20,
              padding: 20,
              width: "60%",
            }}
          >
            <Text style={{ fontWeight: "700", fontSize: 18 }}>
              Travel History
            </Text>

            <Text style={{ marginTop: 10 }}>
              March 2nd : Bus 18
            </Text>

            <Text>March 1st : Bus 18</Text>
          </TouchableOpacity>

          {/* STREAK */}
          <TouchableOpacity
            style={{
              backgroundColor: "#e8e8e8",
              borderRadius: 20,
              padding: 20,
              width: "35%",
              alignItems: "center",
            }}
          >
            <Text style={{ fontWeight: "700", fontSize: 18 }}>
              Streak
            </Text>

            <Text style={{ fontSize: 40, marginTop: 10 }}>
              67🔥
            </Text>
          </TouchableOpacity>
        </View>

        {/* ANNOUNCEMENTS */}
        <View
          style={{
            backgroundColor: "#e0b15c",
            margin: 20,
            borderRadius: 20,
            padding: 20,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "700" }}>
            Announcements
          </Text>

          <Text style={{ marginTop: 10 }}>
            Bus Number 21 is under maintenance. Use buses 31, 36, 42.
          </Text>

          <Text style={{ marginTop: 15 }}>
            4th March 2026 is a holiday due to Holi. Buses 12, 16, 21, 60 will run normally.
          </Text>
        </View>

      </ScrollView>

      {/* FLOATING COMPLAINT BUTTON */}
      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: 80,
          right: 25,
          backgroundColor: "#a0332b",
          width: 60,
          height: 60,
          borderRadius: 30,
          justifyContent: "center",
          alignItems: "center",
          elevation: 5,
        }}
      >
        <Ionicons name="chatbubble-ellipses" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}