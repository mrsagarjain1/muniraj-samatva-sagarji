/**
 * Every archive dataset in one place, for server pages and tests.
 *
 * A component that runs in the browser ("use client") must NOT import from here. This file
 * pulls in every dataset, more than 1 MB of text, and a client component that imports it ships
 * all of it to every visitor. Import the one dataset it needs from ./datasets instead, and load
 * the search index with import("./search-index") when someone searches.
 */
export { devotion, type DevotionData } from "./datasets/devotion";
export { directory, type DirectoryData } from "./datasets/directory";
export { discourses, type DiscoursesData } from "./datasets/discourses";
export { library, type LibraryData } from "./datasets/library";
export { media, type MediaData } from "./datasets/media";
export { pagesIndex, type PageIndexEntry } from "./datasets/pages-index";
export { samadhan, type SamadhanData } from "./datasets/samadhan";
export { getGlobalSearchIndex, type SearchItem } from "./search-index";
