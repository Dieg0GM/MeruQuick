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
    // "出品準備完了" appears twice in the ready view (overline + body).
    // We just need to assert at least one match.
    expect(screen.getAllByText("出品準備完了").length).toBeGreaterThan(0);
  });
});
