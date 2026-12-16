import json from "../../data/directory.json";

export type DirectoryData = typeof json;
export const directory: DirectoryData = json;
