import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, radius, spacing } from "../constants/theme";

type AppButtonProps = Omit<PressableProps, "style"> & {
  label: string;
  variant?: "primary" | "danger";
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  variant = "primary",
  disabled,
  style,
  ...props
}: AppButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        variant === "danger" && styles.danger,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style as ViewStyle,
      ]}
      disabled={disabled}
      {...props}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
  },
  danger: {
    backgroundColor: colors.danger,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "600",
  },
});
