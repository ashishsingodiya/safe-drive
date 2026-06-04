import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { EVENT_LABELS } from "../constants/thresholds";
import { useDriveSession } from "../hooks/use-drive-session";
import { getEventBreakdown } from "../lib/score-calculator";
import { formatDuration } from "../lib/format";
import type { EventType } from "../types/drive";

export default function SummaryScreen() {
  const router = useRouter();
  const { completedSession, clearCompleted } = useDriveSession();

  useEffect(() => {
    if (!completedSession) {
      router.replace("/");
    }
  }, [completedSession, router]);

  if (!completedSession) return null;

  const duration =
    (completedSession.endedAt ?? Date.now()) - completedSession.startedAt;
  const breakdown = getEventBreakdown(completedSession.events);

  function handleDone() {
    clearCompleted();
    router.replace("/");
  }

  return (
    <>
      <Stack.Screen options={{ title: "Drive Summary", headerBackVisible: false }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.score}>{completedSession.score}</Text>
        <Text style={styles.rating}>{completedSession.rating}</Text>

        <View style={styles.stats}>
          <Text style={styles.stat}>Duration: {formatDuration(duration)}</Text>
          <Text style={styles.stat}>
            Total Events: {completedSession.events.length}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Event Breakdown</Text>
        {(Object.keys(breakdown) as EventType[]).map((type) => (
          <View key={type} style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>{EVENT_LABELS[type]}</Text>
            <Text style={styles.breakdownCount}>{breakdown[type]}</Text>
          </View>
        ))}

        <Pressable style={styles.button} onPress={handleDone}>
          <Text style={styles.buttonText}>Done</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 8,
  },
  score: {
    fontSize: 64,
    fontWeight: "700",
    textAlign: "center",
  },
  rating: {
    fontSize: 24,
    textAlign: "center",
    color: "#333",
    marginBottom: 16,
  },
  stats: {
    gap: 4,
    marginBottom: 16,
  },
  stat: {
    fontSize: 16,
    color: "#444",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  breakdownLabel: {
    fontSize: 15,
    flex: 1,
  },
  breakdownCount: {
    fontSize: 15,
    fontWeight: "600",
  },
  button: {
    marginTop: 24,
    backgroundColor: "#111",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
