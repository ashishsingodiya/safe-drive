import { Stack } from "expo-router";
import { DriveProvider } from "../context/drive-provider";

export default function RootLayout() {
  return (
    <DriveProvider>
      <Stack screenOptions={{ headerShown: true }} />
    </DriveProvider>
  );
}
