import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { PageHeader } from "@/components/common/PageHeader";

describe("PageHeader", () => {
  it("renders the title as h1", () => {
    render(<PageHeader title="Generator" />);
    expect(screen.getByRole("heading", { level: 1, name: "Generator" })).toBeInTheDocument();
  });

  it("renders the eyebrow and description", () => {
    render(
      <PageHeader
        eyebrow="Step 1"
        title="Photos"
        description="Upload up to 8 photos"
      />,
    );
    expect(screen.getByText("Step 1")).toBeInTheDocument();
    expect(screen.getByText("Upload up to 8 photos")).toBeInTheDocument();
  });
});
