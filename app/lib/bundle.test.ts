import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) && !/\.test\./.test(entry.name) ? [path] : [];
  });
}

const clientFiles = sourceFiles("app").filter((file) =>
  /^\s*(["'])use client\1/.test(readFileSync(file, "utf8"))
);

describe("first-load JavaScript", () => {
  it("finds the client components", () => {
    expect(clientFiles.length).toBeGreaterThan(10);
  });

  it("keeps the whole archive out of components that run in the browser", () => {
    // archive-data pulls in every dataset (more than 1 MB). A client component imports the one
    // dataset it needs from lib/datasets instead.
    const offenders = clientFiles.filter((file) =>
      /from\s+["'][^"']*\/archive-data["']/.test(readFileSync(file, "utf8"))
    );
    expect(offenders).toEqual([]);
  });

  it("loads the search index only when someone searches", () => {
    // A type import is erased at build time. A plain import would put the index in the first load.
    const offenders = clientFiles.filter((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .some((line) => /^import\s/.test(line) && /search-index/.test(line) && !/^import\s+type\s/.test(line))
    );
    expect(offenders).toEqual([]);
  });
});
