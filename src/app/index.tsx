import { type Href, Stack, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { colors, spacing } from "../constants/theme";
import { useDriveSession } from "../hooks/use-drive-session";

const FEATURES = [
  "Monitor sensors in real time",
  "Detect harsh driving events",
  "Get a safety score after each drive",
];

export default function Index() {
  const router = useRouter();
  const { startDrive, isActive } = useDriveSession();

  function handleStart() {
    startDrive();
    router.push("/drive" as Href);
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen style={styles.screen}>
        <View style={styles.branding}>
          <View style={styles.iconBadge}>
            <Text style={styles.iconText}>🛡️</Text>
          </View>
          <Text style={styles.title}>Safe Drive</Text>
          <Text style={styles.subtitle}>
            Drive smarter with real-time sensor analysis and a personalized
            safety score.
          </Text>
        </View>

        <View style={styles.features}>
          {FEATURES.map((feature) => (
            <View key={feature} style={styles.featureRow}>
              <View style={styles.bullet} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <AppButton
          label="Start Drive"
          onPress={handleStart}
          disabled={isActive}
          style={styles.button}
        />
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: "space-between",
  },
  branding: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },
  iconBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  iconText: {
    fontSize: 36,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textMuted,
    lineHeight: 24,
    textAlign: "center",
    paddingHorizontal: spacing.md,
  },
  features: {
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  featureText: {
    fontSize: 15,
    color: colors.textMuted,
  },
  button: {
    marginBottom: spacing.md,
  },
});
