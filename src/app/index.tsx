import { type Href, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDriveSession } from "../hooks/use-drive-session";

export default function Index() {
  const router = useRouter();
  const { startDrive, isActive } = useDriveSession();

  function handleStart() {
    startDrive();
    router.push("/drive" as Href);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Safe Drive</Text>
      <Text style={styles.subtitle}>
        Track your driving behavior using device sensors and get a safety score.
      </Text>

      <Pressable
        style={[styles.button, isActive && styles.buttonDisabled]}
        onPress={handleStart}
        disabled={isActive}
      >
        <Text style={styles.buttonText}>Start Drive</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#111",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
