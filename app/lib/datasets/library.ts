import json from "../../data/library.json";

export type LibraryData = typeof json;
export const library: LibraryData = json;
