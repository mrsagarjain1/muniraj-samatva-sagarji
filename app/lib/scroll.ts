export function clampScrollProgress(scrollY: number, scrollableHeight: number): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(scrollableHeight) || scrollableHeight <= 0) {
    return 0;
  }
  const ratio = scrollY / scrollableHeight;
  if (ratio <= 0) return 0;
  if (ratio >= 1) return 1;
  return ratio;
}
