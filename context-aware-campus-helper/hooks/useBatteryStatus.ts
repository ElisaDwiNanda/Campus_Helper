import { useState, useEffect } from 'react';

interface BatteryManager extends EventTarget {
  charging: boolean;
  level: number;
}

interface NavigatorWithBattery extends Navigator {
  getBattery?: () => Promise<BatteryManager>;
}

const useBatteryStatus = () => {
  const [level, setLevel] = useState<number | null>(null);
  const [charging, setCharging] = useState<boolean | null>(null);

  useEffect(() => {
    const navigator: NavigatorWithBattery = window.navigator;
    if (!navigator.getBattery) {
      return;
    }

    let batteryManager: BatteryManager;

    const updateBatteryStatus = (battery: BatteryManager) => {
      setLevel(battery.level);
      setCharging(battery.charging);
    };

    navigator.getBattery().then((battery) => {
      batteryManager = battery;
      updateBatteryStatus(batteryManager);

      batteryManager.addEventListener('levelchange', () => updateBatteryStatus(batteryManager));
      batteryManager.addEventListener('chargingchange', () => updateBatteryStatus(batteryManager));
    });

    return () => {
      if (batteryManager) {
        batteryManager.removeEventListener('levelchange', () => updateBatteryStatus(batteryManager));
        batteryManager.removeEventListener('chargingchange', () => updateBatteryStatus(batteryManager));
      }
    };
  }, []);

  return { level, charging };
};

export default useBatteryStatus;
