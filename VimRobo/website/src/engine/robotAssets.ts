import { behindPreview, cached, deviceProfile, gunzipped, mapImage } from "./sceneAssets";
import { downloads, RANK } from "./downloadQueue";
import { robotTier } from "./robotTier";
import type { RobotMesh } from "./robotDog";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The robot's ~29 KB mesh and ~72 KB of small photographs (also used by the relation graph). */
const meshBytes = () => cached("robot-mesh", () => downloads.add(() => gunzipped("robot/dog.vdg.gz", "auto"), RANK.robot, 29_000));
export const robotPhotos = () => cached("robot-photos", () => downloads.add(() => mapImage("robot/frames.webp", "auto"), RANK.robot, 72_000));

/**
 * Starts the robot's small download right behind the scene preview, so it is ready when the scene
 * is. Devices that will not show the robot (see robotTier) download nothing.
 */
export function prefetchRobot() {
  if (robotTier(deviceProfile(), reducedMotion()) === "off") return;
  void meshBytes().catch(() => {});
  void robotPhotos().catch(() => {});
}

/** Everything the robot needs, code included, requested together rather than one after another. */
export function loadRobot() {
  return cached("robot", async () => {
    const assets = behindPreview().then(() => Promise.all([meshBytes(), robotPhotos()]));
    const [module, [bytes, photos]] = await Promise.all([import("../components/RobotDog"), assets]);
    const mesh: RobotMesh = module.decodeRobot(bytes);
    return { Robot: module.default, mesh, photos };
  });
}
export type RobotBundle = Awaited<ReturnType<typeof loadRobot>>;
