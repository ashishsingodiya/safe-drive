export const colors = {
  background: "#0f172a",
  surface: "#1e293b",
  surfaceBorder: "#334155",
  primary: "#14b8a6",
  text: "#f8fafc",
  textMuted: "#94a3b8",
  danger: "#ef4444",
  warning: "#f59e0b",
  success: "#22c55e",
  warningSurface: "#422006",
  warningText: "#fcd34d",
} as const;

export const spacing = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  md: 12,
  lg: 16,
  full: 999,
} as const;

export function getScoreColor(score: number): string {
  if (score >= 90) return colors.success;
  if (score >= 75) return colors.primary;
  if (score >= 60) return colors.warning;
  return colors.danger;
}
