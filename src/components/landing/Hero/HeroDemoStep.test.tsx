import { render, screen } from "@/test/renderWithProviders";
import { describe, expect, it } from "vitest";

import { HERO_DEMO_SEQUENCE } from "@/lib/landing/heroDemoScript";

import { HeroDemoStepView } from "./HeroDemoStep";

describe("HeroDemoStepView", () => {
  it("renders the photo step with the iPhone thumb", () => {
    const step = HERO_DEMO_SEQUENCE[0]!;
    render(<HeroDemoStepView step={step} />);
    expect(screen.getByText("iPhone")).toBeInTheDocument();
  });

  it("renders the brand step with the brand value", () => {
    const step = HERO_DEMO_SEQUENCE[2]!;
    render(<HeroDemoStepView step={step} />);
    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  it("renders the ready step with the success label", () => {
    const step = HERO_DEMO_SEQUENCE[7]!;
    render(<HeroDemoStepView step={step} />);
    // The ready label may be decorated (e.g. "最適化済み・出品準備完了"),
    // so match it as a substring. At least one match is enough.
    expect(screen.getAllByText(/出品準備完了/).length).toBeGreaterThan(0);
  });
});
