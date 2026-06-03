import { Magnetometer } from "expo-sensors";
import { useEffect, useState } from "react";

export function useMagnetometer() {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    let subscription: undefined | { remove: () => void };
    (async () => {
      const isAvailable = await Magnetometer.isAvailableAsync();
      console.log(isAvailable);
      setAvailable(isAvailable);
      if (!isAvailable) return;

      Magnetometer.setUpdateInterval(200);

      subscription = Magnetometer.addListener((data) => {
        setX(data.x);
        setY(data.y);
        setZ(data.z);
        setHeading(getHeading(data.x, data.y));
      });
    })();

    return () => subscription?.remove();
  }, []);

  return { available, x, y, z, heading };
}

function getHeading(x: number, y: number): number {
  const radians = Math.atan2(y, x);
  const degrees = (180 / Math.PI) * radians;

  if (degrees < 0) {
    return -degrees;
  }
  return 360 - degrees;
}
