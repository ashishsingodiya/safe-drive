import { DeviceMotion } from "expo-sensors";
import { useEffect, useState } from "react";

export function useDeviceMotion(enabled: boolean) {
  const [available, setAvailable] = useState<boolean | null>(null);

  const [accelX, setAccelX] = useState(0);
  const [accelY, setAccelY] = useState(0);
  const [accelZ, setAccelZ] = useState(0);

  const [rateX, setRateX] = useState(0);
  const [rateY, setRateY] = useState(0);
  const [rateZ, setRateZ] = useState(0);

  const [orientation, setOrientation] = useState(0);

  useEffect(() => {
    let subscription: undefined | { remove: () => void };
    if (!enabled) return;

    (async () => {
      const isAvailable = await DeviceMotion.isAvailableAsync();
      setAvailable(isAvailable);

      if (!isAvailable) return;

      DeviceMotion.setUpdateInterval(200);

      subscription = DeviceMotion.addListener((data) => {
        const accel = data.acceleration;
        if (accel) {
          setAccelX(accel.x);
          setAccelY(accel.y);
          setAccelZ(accel.z);
        }

        const rate = data.rotationRate;
        if (rate) {
          setRateX(rate.alpha);
          setRateY(rate.beta);
          setRateZ(rate.gamma);
        }

        setOrientation(data.orientation);
      });
    })();

    return () => subscription?.remove();
  }, [enabled]);

  return {
    available,
    accelX,
    accelY,
    accelZ,
    rateX,
    rateY,
    rateZ,
    orientation,
  };
}