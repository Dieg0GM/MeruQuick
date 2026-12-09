import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { EmptyState } from "@/components/common/EmptyState";

describe("EmptyState", () => {
  it("renders the provided title and description", () => {
    render(
      <EmptyState
        title="準備中"
        description="まもなく利用可能です。"
      />,
    );

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("準備中");
    expect(screen.getByText("まもなく利用可能です。")).toBeInTheDocument();
  });

  it("renders the action when provided", () => {
    render(
      <EmptyState
        title="t"
        description="d"
        action={<button type="button">アクション</button>}
      />,
    );

    expect(screen.getByRole("button", { name: "アクション" })).toBeInTheDocument();
  });
});
