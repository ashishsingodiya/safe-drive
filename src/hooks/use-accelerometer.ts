import { Accelerometer } from "expo-sensors";
import { useEffect, useState } from "react";

export function useAccelerometer(enabled: boolean) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);

  useEffect(() => {
    let subscription: undefined | { remove: () => void };
    if (!enabled) return;

    (async () => {
      const isAvailable = await Accelerometer.isAvailableAsync();
      setAvailable(isAvailable);

      if (!isAvailable) return;

      Accelerometer.setUpdateInterval(200);

      subscription = Accelerometer.addListener((data) => {
        setX(data.x);
        setY(data.y);
        setZ(data.z);
      });
    })();

    return () => subscription?.remove();
  }, [enabled]);

  return { available, x, y, z };
}
