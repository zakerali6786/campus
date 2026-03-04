import { View, Text, Button, StyleSheet } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "expo-router";

export default function Home() {
  const { logout, user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Driver Dashboard</Text>

      <Text style={styles.info}>
        Bus: {user?.admissionNumber || "Unknown"}
      </Text>

      <View style={styles.buttonContainer}>
        <Button title="Start Trip" onPress={() => {}} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Stop Trip" onPress={() => {}} />
      </View>

      <View style={styles.logoutContainer}>
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
  info: {
    fontSize: 16,
    marginBottom: 30,
  },
  buttonContainer: {
    marginBottom: 15,
  },
  logoutContainer: {
    marginTop: 40,
  },
});