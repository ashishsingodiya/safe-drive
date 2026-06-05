import { StyleSheet, Text, View } from "react-native";
import { colors, getScoreColor, radius, spacing } from "../constants/theme";
import type { SafetyRating } from "../types/drive";

type ScoreDisplayProps = {
  score: number;
  rating?: SafetyRating;
  size?: "large" | "medium";
};

export function ScoreDisplay({
  score,
  rating,
  size = "large",
}: ScoreDisplayProps) {
  const scoreColor = getScoreColor(score);

  return (
    <View style={styles.container}>
      <Text
        style={[
          size === "large" ? styles.scoreLarge : styles.scoreMedium,
          { color: scoreColor },
        ]}
      >
        {score}
      </Text>
      {rating && (
        <View style={[styles.pill, { backgroundColor: scoreColor }]}>
          <Text style={styles.pillText}>{rating}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: spacing.sm,
  },
  scoreLarge: {
    fontSize: 72,
    fontWeight: "700",
  },
  scoreMedium: {
    fontSize: 36,
    fontWeight: "700",
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  pillText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: "600",
  },
});
