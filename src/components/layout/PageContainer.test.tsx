import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { PageContainer } from "@/components/layout/PageContainer";

describe("PageContainer", () => {
  it("renders children inside a Container", () => {
    render(
      <PageContainer>
        <p>contenido</p>
      </PageContainer>,
    );
    expect(screen.getByText("contenido")).toBeInTheDocument();
  });
});
