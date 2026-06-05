import type { ReactNode } from "react";
import { StyleSheet, View, type ViewStyle } from "react-native";
import { colors, radius, spacing } from "../constants/theme";

type CardProps = {
  children: ReactNode;
  style?: ViewStyle;
  variant?: "default" | "warning";
};

export function Card({ children, style, variant = "default" }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        variant === "warning" && styles.warning,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.md,
  },
  warning: {
    backgroundColor: colors.warningSurface,
    borderColor: colors.warning,
  },
});
