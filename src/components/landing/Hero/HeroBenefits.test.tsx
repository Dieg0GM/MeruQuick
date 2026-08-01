import { render, screen } from "@/test/renderWithProviders";
import { describe, expect, it } from "vitest";

import { HeroBenefits } from "./HeroBenefits";

describe("HeroBenefits", () => {
  it("renders the three benefit values with their labels", () => {
    render(
      <HeroBenefits
        speed="60秒以内"
        speedLabel="1件あたり"
        seo="日本語SEO最適化"
        seoLabel="Mercari / Yahoo"
        langs="8言語対応"
        langsLabel="出力"
      />,
    );
    expect(screen.getByText("60秒以内")).toBeInTheDocument();
    expect(screen.getByText("1件あたり")).toBeInTheDocument();
    expect(screen.getByText("日本語SEO最適化")).toBeInTheDocument();
    expect(screen.getByText("Mercari / Yahoo")).toBeInTheDocument();
    expect(screen.getByText("8言語対応")).toBeInTheDocument();
    expect(screen.getByText("出力")).toBeInTheDocument();
  });
});
