import {
  AGGRESSIVE_STEERING_GYRO_X,
  EVENT_COOLDOWN_MS,
  EXCESSIVE_MOVEMENT_ACCEL,
  HARSH_ACCEL_DELTA_Y,
  HARSH_BRAKE_DELTA_Y,
  PHONE_HANDLING_GYRO,
  SHARP_TURN_GYRO_Z,
} from "../constants/thresholds";
import type { DetectorState, DriveEvent, EventType, SensorSnapshot } from "../types/drive";

export function createInitialDetectorState(): DetectorState {
  return { prev: null, lastEventAt: {} };
}

export function detectEvents(
  curr: SensorSnapshot,
  state: DetectorState,
): { events: DriveEvent[]; nextState: DetectorState } {
  const prev = state.prev;
  if (!prev) {
    return { events: [], nextState: { ...state, prev: curr } };
  }

  const events: DriveEvent[] = [];
  const lastEventAt = { ...state.lastEventAt };

  const tryAdd = (type: EventType) => {
    const last = lastEventAt[type];
    if (last !== undefined && curr.timestamp - last < EVENT_COOLDOWN_MS) return;
    events.push({ type, timestamp: curr.timestamp });
    lastEventAt[type] = curr.timestamp;
  };

  const deltaY = curr.accel.y - prev.accel.y;
  if (deltaY <= HARSH_BRAKE_DELTA_Y) tryAdd("harsh_brake");
  else if (deltaY >= HARSH_ACCEL_DELTA_Y) tryAdd("harsh_acceleration");

  if (Math.abs(curr.gyro.z) >= SHARP_TURN_GYRO_Z) tryAdd("sharp_turn");
  if (Math.abs(curr.gyro.x) >= AGGRESSIVE_STEERING_GYRO_X) {
    tryAdd("aggressive_steering");
  }

  const accelMag = Math.sqrt(
    curr.accel.x ** 2 + curr.accel.y ** 2 + curr.accel.z ** 2,
  );
  if (accelMag >= EXCESSIVE_MOVEMENT_ACCEL) tryAdd("excessive_movement");

  const gyroMag = Math.sqrt(
    curr.gyro.x ** 2 + curr.gyro.y ** 2 + curr.gyro.z ** 2,
  );
  if (
    curr.orientation !== prev.orientation &&
    gyroMag >= PHONE_HANDLING_GYRO
  ) {
    tryAdd("phone_handling");
  }

  return {
    events,
    nextState: { prev: curr, lastEventAt },
  };
}
