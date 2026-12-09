import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { IconBadge } from "@/components/common/IconBadge";

describe("IconBadge", () => {
  it("renders the icon as a child", () => {
    render(
      <IconBadge tone="primary">
        <CheckRoundedIcon data-testid="icon" />
      </IconBadge>,
    );
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("hides the badge from assistive tech", () => {
    const { container } = render(
      <IconBadge tone="neutral">
        <CheckRoundedIcon />
      </IconBadge>,
    );
    const wrapper = container.firstElementChild;
    expect(wrapper?.getAttribute("aria-hidden")).not.toBeNull();
  });
});
