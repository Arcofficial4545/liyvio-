import { saasScene } from "./saas";
import { storeScene } from "./store";
import { universityScene } from "./university";
import type { Scene, SceneId } from "./types";

export const scenes: Record<SceneId, Scene> = {
  saas: saasScene,
  store: storeScene,
  university: universityScene,
};
