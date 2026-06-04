import {
  INITIAL_SCORE,
  SAFETY_RATINGS,
  SCORE_PENALTIES,
} from "../constants/thresholds";
import type {
  DriveEvent,
  EventBreakdown,
  EventType,
  SafetyRating,
} from "../types/drive";

const EVENT_TYPES: EventType[] = [
  "harsh_brake",
  "harsh_acceleration",
  "sharp_turn",
  "aggressive_steering",
  "excessive_movement",
  "phone_handling",
];

export function calculateScore(events: DriveEvent[]): number {
  const penalty = events.reduce(
    (sum, e) => sum + SCORE_PENALTIES[e.type],
    0,
  );
  return Math.max(0, INITIAL_SCORE - penalty);
}

export function getSafetyRating(score: number): SafetyRating {
  return SAFETY_RATINGS.find((r) => score >= r.min)?.label ?? "Poor";
}

export function getEventBreakdown(events: DriveEvent[]): EventBreakdown {
  const breakdown = Object.fromEntries(
    EVENT_TYPES.map((type) => [type, 0]),
  ) as EventBreakdown;

  for (const event of events) {
    breakdown[event.type] += 1;
  }

  return breakdown;
}
