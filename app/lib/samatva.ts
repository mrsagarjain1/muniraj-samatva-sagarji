/**
 * Contemplative scroll ladder inspired by Jain spiritual refinement.
 * As the visitor scrolls through the sanctuary, the subtle header pill
 * progresses from inquiry (Jigyasa) to equanimity (Samatva).
 */
export interface ContemplationStage {
  id: string;
  sanskrit: string;
  label: string;
  accent: string;
}

export const STAGES: readonly ContemplationStage[] = [
  { id: "jigyasa", sanskrit: "जिज्ञासा", label: "Jigyasa", accent: "#c89652" },
  { id: "swadhyaya", sanskrit: "स्वाध्याय", label: "Swadhyaya", accent: "#d48a5b" },
  { id: "viveka", sanskrit: "विवेक", label: "Viveka", accent: "#b8522a" },
  { id: "vairagya", sanskrit: "वैराग्य", label: "Vairagya", accent: "#9fb5a6" },
  { id: "samatva", sanskrit: "समत्व", label: "Samatva", accent: "#e8cfa4" },
  { id: "moksha", sanskrit: "सिद्धालय", label: "Moksha Marg", accent: "#f7f3ec" },
] as const;

export function stageAtProgress(progress: number): ContemplationStage {
  const clamped = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const idx = Math.min(STAGES.length - 1, Math.floor(clamped * STAGES.length));
  return STAGES[idx];
}

export function stageProgressPercent(progress: number): number {
  const clamped = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  return Math.round(clamped * 100);
}
