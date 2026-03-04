import React, { useContext } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AuthContext } from "../../context/AuthContext";

export default function Tracking() {

  const router = useRouter();
  const { user, logout, loading } = useContext(AuthContext);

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
    <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>

      {/* HEADER */}
      <View
        style={{
          backgroundColor: "#e0b15c",
          padding: 20,
          paddingTop: 45,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >

        {/* USER */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={require("../../assets/images/avatar.png")}
            style={{ width: 50, height: 50, borderRadius: 25 }}
          />

          <View style={{ marginLeft: 12 }}>
            <Text style={{ fontWeight: "700", fontSize: 18 }}>
              {user?.name || "User"}
            </Text>
            <Text>{user?.admissionNumber}</Text>
          </View>
        </View>

        {/* RIGHT ICONS */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>

          {/* NOTIFICATION */}
          <TouchableOpacity
            onPress={() => router.push("/notifications")}
            style={{ marginRight: 18 }}
          >
            <Ionicons name="notifications" size={26} />
          </TouchableOpacity>

          {/* LOGOUT */}
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={26} />
          </TouchableOpacity>

        </View>

      </View>


      {/* MAP SECTION */}
      <View style={{ flex: 1 }}>

        <Image
          source={require("../../assets/images/map-placeholder.png")}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
          }}
        />

        {/* BUS CIRCLES */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 20,
          }}
        >

          {["36","31","21","16","18"].map((bus, i) => {

            const colors = ["#e97b2f","#e97b2f","#f4d35e","#7ec850","#4b86d6"];

            return (
              <TouchableOpacity
                key={bus}
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 30,
                  backgroundColor: colors[i],
                  justifyContent: "center",
                  alignItems: "center",
                  marginHorizontal: 6,
                  borderWidth: bus === "18" ? 3 : 0,
                }}
              >
                <Text style={{ fontWeight: "700" }}>{bus}</Text>
              </TouchableOpacity>
            );
          })}

        </View>


        {/* CAPACITY BOX */}
        <View
          style={{
            backgroundColor: "white",
            padding: 8,
            alignSelf: "center",
            marginTop: 8,
            borderWidth: 1,
          }}
        >
          <Text>Capacity : 36/45</Text>
        </View>


        {/* SHARE BUTTON */}
        <TouchableOpacity
          style={{
            position: "absolute",
            right: 20,
            bottom: 180,
            backgroundColor: "#f4d35e",
            width: 55,
            height: 55,
            borderRadius: 30,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="share-social" size={24} />
        </TouchableOpacity>


        {/* COMPLAINT BUTTON */}
        <TouchableOpacity
          style={{
            position: "absolute",
            right: 20,
            bottom: 110,
            backgroundColor: "#a0332b",
            width: 55,
            height: 55,
            borderRadius: 30,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color="white" />
        </TouchableOpacity>


        {/* STOP TIMELINE */}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            backgroundColor: "#f4d35e",
            padding: 20,
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
          }}
        >

          <ScrollView>

            <Text style={{ fontWeight: "700", fontSize: 18 }}>
              Lakdi-ka-pul
            </Text>
            <Text>Reached at 7:42 AM</Text>


            <Text style={{ marginTop: 10, fontWeight: "700", fontSize: 18 }}>
              NMDC - Masab Tank
            </Text>
            <Text>Reached at 7:56 AM</Text>


            <Text style={{ marginTop: 10, fontWeight: "700", fontSize: 18 }}>
              Mehdipatnam
            </Text>
            <Text>1.2 Km away from stop</Text>
            <Text style={{ color: "red" }}>Arriving by 8:07 AM</Text>


            <Text style={{ marginTop: 10, fontWeight: "700", fontSize: 18 }}>
              Langar House
            </Text>
            <Text>Will arriving by 8:14 AM</Text>

          </ScrollView>

        </View>

      </View>
    </View>
  );
}