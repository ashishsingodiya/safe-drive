import { LightSensor } from "expo-sensors";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

export function useLightSensor(enabled: boolean) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [lux, setLux] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    if (Platform.OS !== "android") {
      setAvailable(false);
      return;
    }

    let subscription: undefined | { remove: () => void };

    (async () => {
      const isAvailable = await LightSensor.isAvailableAsync();
      setAvailable(isAvailable);

      if (!isAvailable) return;

      LightSensor.setUpdateInterval(200);

      subscription = LightSensor.addListener((data) => {
        setLux(data.illuminance);
      });
    })();

    return () => subscription?.remove();
  }, [enabled]);

  return { available, lux };
}
