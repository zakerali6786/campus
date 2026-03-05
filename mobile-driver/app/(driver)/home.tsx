import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "expo-router";

export default function Home() {
  const { logout, user } = useAuth();
  const router = useRouter();

  const [tripStarted, setTripStarted] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  const toggleTrip = () => {
    setTripStarted(!tripStarted);
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            style={styles.avatar}
          />

          <View>
            <Text style={styles.welcome}>
              Welcome {user?.name || "Driver"}!
            </Text>
            <Text style={styles.bus}>
              BUS No: {user?.admissionNumber?.replace("DRIVER_BUS", "") || "07"}
            </Text>
          </View>
        </View>
      </View>

      {/* ROUTE CARD */}
      <View style={styles.routeCard}>
        <Text style={styles.routeTitle}>ROUTE DETAILS:</Text>

        <View style={styles.routeRow}>
          <Text style={styles.stop}>Uppal</Text>
          <Text style={styles.arrow}>↓</Text>
          <Text style={styles.stop}>Chaitanya Bharathi Institute of Technology</Text>
        </View>
      </View>

      {/* START TRIP */}
      <View style={styles.tripRow}>
        <TouchableOpacity style={styles.startButton} onPress={toggleTrip}>
          <Text style={styles.startText}>
            {tripStarted ? "STOP TRIP" : "START TRIP"}
          </Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.tripLabel}>TRIP STATUS:</Text>
          <Text style={styles.tripStatus}>
            {tripStarted ? "Running" : "Not Started"}
          </Text>
        </View>
      </View>

      {/* STATUS CARD */}
      <View style={styles.statusCard}>
        <Text style={styles.statusText}>📡 GPS Status: 🟢 LIVE</Text>
        <Text style={styles.statusText}>📶 Scanner Connected: YES</Text>
        <Text style={styles.statusText}>👨‍🎓 Students Boarded: 36/45</Text>
      </View>

      {/* STOPS */}
      <View style={styles.stopsCard}>
        <Text style={styles.stopTitle}>STOPS ON THE WAY:</Text>

        <View style={styles.stopItem}>
          <Text style={styles.stopName}>Lakdi-ka-pul</Text>
          <Text>Reached at 7:42 AM</Text>
        </View>

        <View style={styles.stopItem}>
          <Text style={styles.stopName}>NMDC - Masab Tank</Text>
          <Text>Reached at 7:56 AM</Text>
        </View>

        <View style={styles.stopItem}>
          <Text style={styles.stopName}>Mehdipatnam</Text>
          <Text>1.2 Km away from stop</Text>
          <Text style={styles.arriving}>Arriving by 8:07 AM</Text>
        </View>

        <View style={styles.stopItem}>
          <Text style={styles.stopName}>Langar House</Text>
          <Text>Will arriving by 8:14 AM</Text>
        </View>
      </View>

      {/* FOOTER BUTTONS */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.issueButton}>
          <Text style={styles.issueText}>REPORT ISSUE</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>LOGOUT</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  header: {
    backgroundColor: "#e0b15c",
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },

  welcome: {
    fontSize: 18,
    fontWeight: "700",
  },

  bus: {
    fontSize: 16,
    marginTop: 4,
  },

  routeCard: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 20,
  },

  routeTitle: {
    fontWeight: "700",
    marginBottom: 10,
  },

  routeRow: {
    alignItems: "center",
  },

  stop: {
    fontSize: 16,
    fontWeight: "600",
  },

  arrow: {
    fontSize: 22,
    marginVertical: 5,
  },

  tripRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    alignItems: "center",
  },

  startButton: {
    backgroundColor: "#5c8de0",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
  },

  startText: {
    color: "white",
    fontWeight: "700",
  },

  tripLabel: {
    fontSize: 12,
  },

  tripStatus: {
    fontWeight: "700",
  },

  statusCard: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 20,
  },

  statusText: {
    marginBottom: 8,
    fontSize: 15,
  },

  stopsCard: {
    backgroundColor: "#e0b15c",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
  },

  stopTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  stopItem: {
    marginBottom: 10,
  },

  stopName: {
    fontSize: 16,
    fontWeight: "700",
  },

  arriving: {
    color: "red",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    margin: 20,
  },

  issueButton: {
    backgroundColor: "#e67e22",
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 12,
  },

  issueText: {
    color: "white",
    fontWeight: "700",
  },

  logoutButton: {
    backgroundColor: "#c0392b",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 12,
  },

  logoutText: {
    color: "white",
    fontWeight: "700",
  },

});