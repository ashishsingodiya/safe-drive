import type { ReactNode } from "react";
import {
  DriveContext,
  useDriveSessionState,
} from "../hooks/use-drive-session";

export function DriveProvider({ children }: { children: ReactNode }) {
  const value = useDriveSessionState();
  return (
    <DriveContext.Provider value={value}>{children}</DriveContext.Provider>
  );
}
