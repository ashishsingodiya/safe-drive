import { Gyroscope } from "expo-sensors";
import { useEffect, useState } from "react";

export function useGyroscope(enabled: boolean) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);

  useEffect(() => {
    let subscription: undefined | { remove: () => void };
    if (!enabled) return;

    (async () => {
      const isAvailable = await Gyroscope.isAvailableAsync();
      setAvailable(isAvailable);

      if (!isAvailable) return;

      Gyroscope.setUpdateInterval(200);

      subscription = Gyroscope.addListener((data) => {
        setX(data.x);
        setY(data.y);
        setZ(data.z);
      });
    })();

    return () => subscription?.remove();
  }, [enabled]);

  return { available, x, y, z };
}
