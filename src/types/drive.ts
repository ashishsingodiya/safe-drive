export type EventType =
  | "harsh_brake"
  | "harsh_acceleration"
  | "sharp_turn"
  | "aggressive_steering"
  | "excessive_movement"
  | "phone_handling";

export type DriveEvent = {
  type: EventType;
  timestamp: number;
};

export type EventBreakdown = Record<EventType, number>;

export type SafetyRating = "Excellent" | "Good" | "Fair" | "Poor";

export type DriveSession = {
  id: string;
  startedAt: number;
  endedAt?: number;
  events: DriveEvent[];
  score: number;
  rating: SafetyRating;
};

/** Flat sensor reading used by the event detector */
export type SensorSnapshot = {
  timestamp: number;
  accel: { x: number; y: number; z: number };
  gyro: { x: number; y: number; z: number };
  orientation: number;
};

export type DetectorState = {
  prev: SensorSnapshot | null;
  lastEventAt: Partial<Record<EventType, number>>;
};
