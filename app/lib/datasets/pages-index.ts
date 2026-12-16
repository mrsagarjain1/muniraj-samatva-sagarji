import json from "../../data/pages-index.json";

export type PageIndexEntry = (typeof json)[number];
export const pagesIndex: PageIndexEntry[] = json;
