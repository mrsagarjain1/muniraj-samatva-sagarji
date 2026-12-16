import { describe, expect, it } from "vitest";
import {
  devotion,
  directory,
  discourses,
  getGlobalSearchIndex,
  library,
  pagesIndex,
  samadhan,
} from "./archive-data";
import { stageAtProgress, stageProgressPercent, STAGES } from "./samatva";
import { clampScrollProgress } from "./scroll";

describe("scroll & samatva progression", () => {
  it("clamps scroll ratios safely", () => {
    expect(clampScrollProgress(-10, 1000)).toBe(0);
    expect(clampScrollProgress(500, 1000)).toBe(0.5);
    expect(clampScrollProgress(1500, 1000)).toBe(1);
    expect(clampScrollProgress(100, 0)).toBe(0);
  });

  it("maps scroll progress cleanly across all contemplation stages", () => {
    expect(stageAtProgress(0)).toEqual(STAGES[0]);
    expect(stageAtProgress(1)).toEqual(STAGES[STAGES.length - 1]);
    expect(stageProgressPercent(0.5)).toBe(50);
  });
});

describe("REA extracted archive completeness", () => {
  it("retains all 58 captured source pages", () => {
    expect(pagesIndex.length).toBe(58);
  });

  it("contains complete discourse collections", () => {
    expect(discourses.pravachanSeries.length).toBeGreaterThanOrEqual(15);
    expect(discourses.brihadDravyaEpisodes.length).toBe(390);
    expect(discourses.vishapaharTalks.length).toBe(45);
    expect(discourses.seasons.length).toBe(5);
    expect(discourses.digitalPathshala.length).toBe(9);
  });

  it("contains all Jigyasa Samadhan Q&As", () => {
    expect(samadhan.items.length).toBe(223);
  });

  it("contains devotion lyrics, bhajans, aartis, and pooja", () => {
    expect(devotion.bhajans.length).toBeGreaterThanOrEqual(15);
    expect(devotion.stotras.length).toBe(4);
    expect(devotion.aartis.length).toBe(6);
    expect(devotion.pooja.text.length).toBeGreaterThan(2000);
    expect(devotion.abhayKumarBhajans.length).toBeGreaterThanOrEqual(20);
  });

  it("contains complete scriptural library & Sampoorna directory", () => {
    expect(library.pramukhGranths.length).toBe(9);
    expect(library.jainGranthPdfs.length).toBe(33);
    expect(library.acharyaVishuddha.granths.length).toBe(64);
    expect(library.sahityaEssays.length).toBe(10);
    expect(library.symposiums.length).toBe(10);
    expect(library.gloryChapters.length).toBe(9);
    expect(directory.categories.length).toBe(13);
  });

  it("builds a rich global search index without empty titles", () => {
    const idx = getGlobalSearchIndex();
    expect(idx.length).toBeGreaterThan(1000);
    expect(idx.every((item) => item.title.trim().length > 0)).toBe(true);
  });
});
