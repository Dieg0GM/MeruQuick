import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Section } from "@/components/common/Section";

describe("Section", () => {
  it("renders the title and children", () => {
    render(
      <Section title="Photos">
        <p>upload zone</p>
      </Section>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Photos" })).toBeInTheDocument();
    expect(screen.getByText("upload zone")).toBeInTheDocument();
  });

  it("renders the eyebrow when provided", () => {
    render(
      <Section eyebrow="Step 1" title="Photos">
        <p>x</p>
      </Section>,
    );
    expect(screen.getByText("Step 1")).toBeInTheDocument();
  });

  it("renders without a header when only children are given", () => {
    render(
      <Section>
        <p>just content</p>
      </Section>,
    );
    expect(screen.getByText("just content")).toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });
});
