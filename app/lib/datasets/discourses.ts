import json from "../../data/discourses.json";

export type DiscoursesData = typeof json;
export const discourses: DiscoursesData = json;
