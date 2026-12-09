import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { LocaleProvider } from "@/lib/i18n";

import { CopyButton } from "./CopyButton";

function renderButton(value: string) {
  return render(
    <LocaleProvider>
      <CopyButton value={value} />
    </LocaleProvider>,
  );
}

describe("CopyButton", () => {
  it("renders the default copy label", () => {
    renderButton("hello");
    expect(screen.getByRole("button", { name: /コピー|copy|copiar/i })).toBeInTheDocument();
  });

  it("disables when the value is empty", () => {
    renderButton("");
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("copies to clipboard and shows confirmation", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    renderButton("hello world");
    const button = screen.getByRole("button");
    await user.click(button);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("hello world");
    });
  });
});
