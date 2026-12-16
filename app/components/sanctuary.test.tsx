import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ImmersiveProvider } from "./immersive/ImmersiveProvider";
import { MotionToggle } from "./MotionToggle";
import { SamatvaMeter } from "./SamatvaMeter";

describe("Sanctuary immersive controls", () => {
  it("toggles motion state via MotionToggle", () => {
    render(
      <ImmersiveProvider>
        <MotionToggle />
      </ImmersiveProvider>
    );
    const btn = screen.getByRole("button");
    const initialPressed = btn.getAttribute("aria-pressed");
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-pressed")).not.toBe(initialPressed);
  });

  it("renders SamatvaMeter with initial Jigyasa stage", () => {
    render(
      <ImmersiveProvider>
        <SamatvaMeter />
      </ImmersiveProvider>
    );
    expect(screen.getByText("Jigyasa")).toBeInTheDocument();
  });
});
