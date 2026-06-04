import { type Href, Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EVENT_LABELS } from "../constants/thresholds";
import { useDriveSession } from "../hooks/use-drive-session";
import { formatDuration } from "../lib/format";

export default function DriveScreen() {
  const router = useRouter();
  const { session, endDrive } = useDriveSession();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!session) {
      router.replace("/");
      return;
    }

    const tick = () => setElapsed(Date.now() - session.startedAt);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [session, router]);

  if (!session) return null;

  const lastEvent = session.events.at(-1);

  function handleEnd() {
    endDrive();
    router.replace("/summary" as Href);
  }

  return (
    <>
      <Stack.Screen options={{ title: "Driving", headerBackVisible: false }} />
      <View style={styles.container}>
        <Text style={styles.label}>Duration</Text>
        <Text style={styles.duration}>{formatDuration(elapsed)}</Text>

        <View style={styles.row}>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Score</Text>
            <Text style={styles.cardValue}>{session.score}</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Events</Text>
            <Text style={styles.cardValue}>{session.events.length}</Text>
          </View>
        </View>

        {lastEvent && (
          <Text style={styles.lastEvent}>
            Last: {EVENT_LABELS[lastEvent.type]}
          </Text>
        )}

        <Pressable style={styles.endButton} onPress={handleEnd}>
          <Text style={styles.endButtonText}>End Drive</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
  },
  label: {
    fontSize: 16,
    color: "#666",
  },
  duration: {
    fontSize: 48,
    fontWeight: "700",
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  card: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  cardLabel: {
    color: "#666",
    fontSize: 14,
  },
  cardValue: {
    fontSize: 28,
    fontWeight: "700",
  },
  lastEvent: {
    marginTop: 8,
    fontSize: 15,
    color: "#444",
  },
  endButton: {
    marginTop: "auto",
    backgroundColor: "#c0392b",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  endButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
