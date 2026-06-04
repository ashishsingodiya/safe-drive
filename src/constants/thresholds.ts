import type { EventType, SafetyRating } from "../types/drive";

export const SENSOR_INTERVAL_MS = 200;
export const EVENT_COOLDOWN_MS = 3000;

export const HARSH_BRAKE_DELTA_Y = -0.4;
export const HARSH_ACCEL_DELTA_Y = 0.4;

export const SHARP_TURN_GYRO_Z = 1.8;

export const AGGRESSIVE_STEERING_GYRO_X = 1.8;

export const EXCESSIVE_MOVEMENT_ACCEL = 1.6;

export const PHONE_HANDLING_GYRO = 1.5;

export const INITIAL_SCORE = 100;

export const SCORE_PENALTIES: Record<EventType, number> = {
  harsh_brake: 5,
  harsh_acceleration: 5,
  sharp_turn: 3,
  aggressive_steering: 3,
  excessive_movement: 4,
  phone_handling: 10,
};

export const SAFETY_RATINGS: { min: number; label: SafetyRating }[] = [
  { min: 90, label: "Excellent" },
  { min: 75, label: "Good" },
  { min: 60, label: "Fair" },
  { min: 0, label: "Poor" },
];

export const EVENT_LABELS: Record<EventType, string> = {
  harsh_brake: "Harsh Braking",
  harsh_acceleration: "Harsh Acceleration",
  sharp_turn: "Sharp Turn",
  aggressive_steering: "Aggressive Steering",
  excessive_movement: "Excessive Device Movement",
  phone_handling: "Phone Handling",
};
