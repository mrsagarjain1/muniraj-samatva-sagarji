import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GlobalSearchProvider, useGlobalSearch } from "./GlobalSearch";

function OpenButton() {
  const { openSearch } = useGlobalSearch();
  return (
    <button type="button" onClick={openSearch}>
      open search
    </button>
  );
}

describe("GlobalSearch", () => {
  it("loads the index when search opens, then finds entries", async () => {
    render(
      <GlobalSearchProvider>
        <OpenButton />
      </GlobalSearchProvider>
    );

    // Nothing is fetched or shown before search opens.
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("open search"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Loading the search index...")).toBeInTheDocument();

    // The index arrives after a moment: the first 48 of thousands of records are listed.
    expect(
      await screen.findByText(/Showing 48 of \d{4,} indexed records/, {}, { timeout: 15_000 })
    ).toBeInTheDocument();
    expect(screen.queryByText("Loading the search index...")).not.toBeInTheDocument();

    const input = screen.getByRole("searchbox");
    fireEvent.change(input, { target: { value: "Jigyasa Samadhan" } });
    expect(await screen.findAllByText(/Jigyasa Samadhan/i)).not.toHaveLength(0);
  }, 20_000);
});
