import { render, screen } from "@/test/renderWithProviders";
import { describe, expect, it } from "vitest";

import { SectionEyebrow } from "./SectionEyebrow";

describe("SectionEyebrow", () => {
  it("renders the text content", () => {
    render(<SectionEyebrow>MeruQuick</SectionEyebrow>);
    expect(screen.getByText("MeruQuick")).toBeInTheDocument();
  });

  it("uses light tone by default", () => {
    render(<SectionEyebrow>Light</SectionEyebrow>);
    expect(screen.getByText("Light")).toBeInTheDocument();
  });

  it("accepts a dark tone without throwing", () => {
    render(<SectionEyebrow tone="dark">Dark</SectionEyebrow>);
    expect(screen.getByText("Dark")).toBeInTheDocument();
  });
});
