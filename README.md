# Safe Drive

A mobile app that uses device sensors to analyze driving behavior and generate a driving safety score. Built with [Expo](https://expo.dev) and React Native.

Similar concepts are used in insurance telematics, fleet management, and driver safety systems.

## Features

- **Start / End Drive** — record a driving session with one tap
- **Real-time sensor monitoring** — accelerometer, gyroscope, and device motion
- **Event detection** — harsh braking, acceleration, sharp turns, and more
- **Safety score** — starts at 100, deducts points per detected event
- **Drive summary** — duration, event breakdown, final score, and safety rating

## Screens

| Screen      | Description                                                |
| ----------- | ---------------------------------------------------------- |
| **Home**    | Start a new drive session                                  |
| **Drive**   | Live duration, score, event count, and last detected event |
| **Summary** | Final score, safety rating, and per-event breakdown        |

## Screenshots

![Safe Drive app screenshots](docs/screenshots.jpg)

## Detected Events

| Event                     | Sensor logic                                | Score penalty |
| ------------------------- | ------------------------------------------- | ------------- |
| Harsh Braking             | Sudden deceleration on accelerometer Y axis | −5            |
| Harsh Acceleration        | Sudden acceleration on accelerometer Y axis | −5            |
| Sharp Turn                | High gyroscope Z rotation rate              | −3            |
| Aggressive Steering       | High gyroscope X rotation rate              | −3            |
| Excessive Device Movement | Accelerometer magnitude spike               | −4            |
| Phone Handling            | Screen orientation change + gyro movement   | −10           |

## Detection Thresholds

All thresholds live in [`src/constants/thresholds.ts`](src/constants/thresholds.ts) and can be tuned on a real device.

| Constant                     | Value | Unit  | Description                              |
| ---------------------------- | ----- | ----- | ---------------------------------------- |
| `SENSOR_INTERVAL_MS`         | 200   | ms    | Sensor polling interval                  |
| `EVENT_COOLDOWN_MS`          | 3000  | ms    | Minimum gap between same event type      |
| `HARSH_BRAKE_DELTA_Y`        | −0.4  | g     | Y-axis drop between samples              |
| `HARSH_ACCEL_DELTA_Y`        | 0.4   | g     | Y-axis rise between samples              |
| `SHARP_TURN_GYRO_Z`          | 1.8   | rad/s | Z-axis rotation rate                     |
| `AGGRESSIVE_STEERING_GYRO_X` | 1.8   | rad/s | X-axis rotation rate                     |
| `EXCESSIVE_MOVEMENT_ACCEL`   | 1.6   | g     | Total acceleration magnitude             |
| `PHONE_HANDLING_GYRO`        | 1.5   | rad/s | Gyro magnitude during orientation change |

**Units:** accelerometer readings are in **g** (1.0 ≈ Earth's gravity). Gyroscope readings are in **rad/s**.

## Safety Ratings

| Score  | Rating    |
| ------ | --------- |
| 90–100 | Excellent |
| 75–89  | Good      |
| 60–74  | Fair      |
| 0–59   | Poor      |

## Tech Stack

- **Expo SDK 55** — managed React Native workflow
- **Expo Router** — file-based navigation
- **expo-sensors** — accelerometer, gyroscope, device motion
- **TypeScript**

## Project Structure

```
src/
├── app/                  # Screens (Expo Router)
│   ├── index.tsx         # Home
│   ├── drive.tsx         # Active session
│   └── summary.tsx       # End-of-drive dashboard
├── components/           # Shared UI (Screen, Card, AppButton, ScoreDisplay)
├── constants/
│   ├── thresholds.ts     # Event detection & scoring constants
│   └── theme.ts          # Dark theme palette
├── context/
│   └── drive-provider.tsx
├── hooks/
│   ├── use-accelerometer.ts
│   ├── use-gyroscope.ts
│   ├── use-device-motion.ts
│   └── use-drive-session.ts
├── lib/
│   ├── event-detector.ts # Pure event detection logic
│   ├── score-calculator.ts
│   └── format.ts
└── types/
    └── drive.ts          # DriveSession, DriveEvent, etc.
```

## Architecture

```
Sensors (hooks) → SensorSnapshot → event-detector → DriveEvent[]
                                          ↓
                              score-calculator → DriveSession
```

Sensors only subscribe while a drive is active (`enabled` flag) to save battery. Event detection and scoring are pure functions with no React dependencies.

## Getting Started

### Prerequisites

- Node.js 18+
- [Expo Go](https://expo.dev/go) on a physical device (recommended), or an iOS/Android emulator

### Install & Run

```bash
pnpm install
pnpm start
```

Then scan the QR code with Expo Go, or press `i` / `a` for iOS / Android simulator.

### Testing

Use a **real device** for meaningful results — simulators do not simulate driving forces well.

1. Tap **Start Drive**
2. Simulate events:
   - Quick forward/back flick → harsh brake / acceleration
   - Twist phone → sharp turn
   - Wiggle left-right → aggressive steering
   - Shake phone → excessive movement
   - Rotate portrait ↔ landscape while moving → phone handling
3. Tap **End Drive** and review the summary

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `pnpm start`   | Start Expo dev server    |
| `pnpm ios`     | Open on iOS simulator    |
| `pnpm android` | Open on Android emulator |
| `pnpm lint`    | Run ESLint               |