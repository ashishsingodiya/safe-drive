import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { Card } from "../components/Card";
import { ScoreDisplay } from "../components/ScoreDisplay";
import { EVENT_LABELS } from "../constants/thresholds";
import { colors, spacing } from "../constants/theme";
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
  const nonZeroEvents = (Object.keys(breakdown) as EventType[]).filter(
    (type) => breakdown[type] > 0,
  );

  function handleDone() {
    clearCompleted();
    router.replace("/");
  }

  return (
    <>
      <Stack.Screen
        options={{ title: "Drive Summary", headerBackVisible: false }}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
      >
        <ScoreDisplay
          score={completedSession.score}
          rating={completedSession.rating}
        />

        <View style={styles.statsRow}>
          <Card style={styles.miniCard}>
            <Text style={styles.miniLabel}>Duration</Text>
            <Text style={styles.miniValue}>{formatDuration(duration)}</Text>
          </Card>
          <Card style={styles.miniCard}>
            <Text style={styles.miniLabel}>Total Events</Text>
            <Text style={styles.miniValue}>
              {completedSession.events.length}
            </Text>
          </Card>
        </View>

        <Text style={styles.sectionTitle}>Event Breakdown</Text>
        <Card>
          {nonZeroEvents.length === 0 ? (
            <Text style={styles.emptyText}>No events detected — great drive!</Text>
          ) : (
            nonZeroEvents.map((type) => (
              <View key={type} style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>
                  {EVENT_LABELS[type]}
                </Text>
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>{breakdown[type]}</Text>
                </View>
              </View>
            ))
          )}
        </Card>

        <AppButton label="Done" onPress={handleDone} style={styles.button} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  miniCard: {
    flex: 1,
    gap: spacing.sm,
  },
  miniLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },
  miniValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
    marginTop: spacing.sm,
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceBorder,
  },
  breakdownLabel: {
    fontSize: 15,
    color: colors.text,
    flex: 1,
  },
  countBadge: {
    backgroundColor: colors.surfaceBorder,
    borderRadius: 12,
    minWidth: 28,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    alignItems: "center",
  },
  countText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 15,
    textAlign: "center",
    paddingVertical: spacing.sm,
  },
  button: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
});
