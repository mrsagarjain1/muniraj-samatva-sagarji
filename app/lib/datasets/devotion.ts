import json from "../../data/devotion.json";

export type DevotionData = typeof json;
export const devotion: DevotionData = json;
