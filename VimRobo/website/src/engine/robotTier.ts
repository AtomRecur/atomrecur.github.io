import type { RobotTier } from "./robotDog";

/** Who gets the robot, judged before anything is downloaded. */
export function robotTier(profile: { compact: boolean; saveData: boolean }, reduced: boolean): RobotTier {
  if (reduced || profile.saveData) return "off";
  const device = navigator as Navigator & { deviceMemory?: number };
  if ((device.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2) return "off";
  return profile.compact || (navigator.hardwareConcurrency ?? 8) < 6 ? "lite" : "high";
}
