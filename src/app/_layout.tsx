import { Stack } from "expo-router";
import { DriveProvider } from "../context/drive-provider";
import { colors } from "../constants/theme";

export default function RootLayout() {
  return (
    <DriveProvider>
      <Stack
        screenOptions={{
          headerShown: true,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: "600" },
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </DriveProvider>
  );
}
