import { type Href, Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { Card } from "../components/Card";
import { Screen } from "../components/Screen";
import { colors, getScoreColor, spacing } from "../constants/theme";
import { EVENT_LABELS } from "../constants/thresholds";
import { useDriveSession } from "../hooks/use-drive-session";
import { formatDuration } from "../lib/format";

export default function DriveScreen() {
  const router = useRouter();
  const { session, completedSession, endDrive } = useDriveSession();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!session && !completedSession) {
      router.replace("/");
      return;
    }

    if (!session) {
      return;
    }

    const activeSession = session;
    const tick = () => setElapsed(Date.now() - activeSession.startedAt);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [session, completedSession, router]);

  if (!session) return null;

  const lastEvent = session.events.at(-1);
  const scoreColor = getScoreColor(session.score);

  function handleEnd() {
    endDrive();
    router.replace("/summary" as Href);
  }

  return (
    <>
      <Stack.Screen options={{ title: "Driving", headerBackVisible: false }} />
      <Screen style={styles.screen}>
        <View style={styles.statusRow}>
          <View style={styles.recordingDot} />
          <Text style={styles.statusText}>Recording</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.duration}>{formatDuration(elapsed)}</Text>
        </View>

        <View style={styles.row}>
          <Card style={styles.statCard}>
            <Text style={styles.cardLabel}>Score</Text>
            <Text style={[styles.cardValue, { color: scoreColor }]}>
              {session.score}
            </Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.cardLabel}>Events</Text>
            <Text style={styles.cardValue}>{session.events.length}</Text>
          </Card>
        </View>

        {lastEvent && (
          <Card variant="warning">
            <Text style={styles.alertLabel}>Last event detected</Text>
            <Text style={styles.alertText}>
              {EVENT_LABELS[lastEvent.type]}
            </Text>
          </Card>
        )}

        <AppButton
          label="End Drive"
          variant="danger"
          onPress={handleEnd}
          style={styles.endButton}
        />
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    gap: spacing.md,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  recordingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.danger,
  },
  statusText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  hero: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  label: {
    fontSize: 16,
    color: colors.textMuted,
  },
  duration: {
    fontSize: 52,
    fontWeight: "700",
    color: colors.text,
    fontVariant: ["tabular-nums"],
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    gap: spacing.sm,
  },
  cardLabel: {
    color: colors.textMuted,
    fontSize: 14,
  },
  cardValue: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.text,
  },
  alertLabel: {
    color: colors.warningText,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  alertText: {
    color: colors.warningText,
    fontSize: 16,
    fontWeight: "600",
  },
  endButton: {
    marginTop: "auto",
  },
});
