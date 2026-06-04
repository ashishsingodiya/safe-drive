import { createContext, useContext, useEffect, useRef, useState } from "react";
import { INITIAL_SCORE } from "../constants/thresholds";
import {
  createInitialDetectorState,
  detectEvents,
} from "../lib/event-detector";
import {
  calculateScore,
  getSafetyRating,
} from "../lib/score-calculator";
import type { DetectorState, DriveSession } from "../types/drive";
import { useAccelerometer } from "./use-accelerometer";
import { useDeviceMotion } from "./use-device-motion";
import { useGyroscope } from "./use-gyroscope";

export type DriveContextValue = {
  session: DriveSession | null;
  completedSession: DriveSession | null;
  isActive: boolean;
  startDrive: () => void;
  endDrive: () => DriveSession | null;
  clearCompleted: () => void;
};

export const DriveContext = createContext<DriveContextValue | null>(null);

export function useDriveSessionState(): DriveContextValue {
  const [session, setSession] = useState<DriveSession | null>(null);
  const [completedSession, setCompletedSession] = useState<DriveSession | null>(
    null,
  );

  const detectorRef = useRef<DetectorState>(createInitialDetectorState());
  const sessionRef = useRef(session);
  sessionRef.current = session;
  const isActive = session !== null && session.endedAt === undefined;

  const accel = useAccelerometer(isActive);
  const gyro = useGyroscope(isActive);
  const motion = useDeviceMotion(isActive);

  useEffect(() => {
    if (!isActive) return;

    const snapshot = {
      timestamp: Date.now(),
      accel: { x: accel.x, y: accel.y, z: accel.z },
      gyro: { x: gyro.x, y: gyro.y, z: gyro.z },
      orientation: motion.orientation,
    };

    const { events, nextState } = detectEvents(
      snapshot,
      detectorRef.current,
    );
    detectorRef.current = nextState;

    if (events.length === 0) return;

    setSession((prev) => {
      if (!prev || prev.endedAt) return prev;
      const allEvents = [...prev.events, ...events];
      const score = calculateScore(allEvents);
      return {
        ...prev,
        events: allEvents,
        score,
        rating: getSafetyRating(score),
      };
    });
  }, [
    isActive,
    accel.x,
    accel.y,
    accel.z,
    gyro.x,
    gyro.y,
    gyro.z,
    motion.orientation,
  ]);

  function startDrive() {
    detectorRef.current = createInitialDetectorState();
    setCompletedSession(null);
    setSession({
      id: Date.now().toString(),
      startedAt: Date.now(),
      events: [],
      score: INITIAL_SCORE,
      rating: "Excellent",
    });
  }

  function endDrive(): DriveSession | null {
    const prev = sessionRef.current;
    if (!prev || prev.endedAt) return null;

    const score = calculateScore(prev.events);
    const ended: DriveSession = {
      ...prev,
      endedAt: Date.now(),
      score,
      rating: getSafetyRating(score),
    };

    setCompletedSession(ended);
    setSession(null);
    detectorRef.current = createInitialDetectorState();
    return ended;
  }

  function clearCompleted() {
    setCompletedSession(null);
  }

  return {
    session,
    completedSession,
    isActive,
    startDrive,
    endDrive,
    clearCompleted,
  };
}

export function useDriveSession(): DriveContextValue {
  const ctx = useContext(DriveContext);
  if (!ctx) {
    throw new Error("useDriveSession must be used within DriveProvider");
  }
  return ctx;
}
