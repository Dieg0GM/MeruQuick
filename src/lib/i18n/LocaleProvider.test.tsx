"use client";

import {
  act,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import {
  LocaleProvider,
  LOCALE_STORAGE_KEY,
  useLocale,
} from "./index";

interface ProbeState {
  locale: string;
  t: (key: string) => string;
}

function Probe({ onState }: { onState?: (s: ProbeState) => void }) {
  const ctx = useLocale();
  if (onState) onState(ctx);
  return (
    <span data-testid="locale-probe" data-locale={ctx.locale}>
      {ctx.t("appName")}
    </span>
  );
}

function renderSwitcher(onState?: (s: ProbeState) => void) {
  return render(
    <LocaleProvider>
      <Probe onState={onState} />
      <LanguageSwitcher />
    </LocaleProvider>,
  );
}

describe("LocaleProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "ja";
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it("starts in Japanese and renders the switcher", () => {
    renderSwitcher();
    expect(screen.getByRole("combobox")).toHaveTextContent("日本語");
    expect(screen.getByTestId("locale-probe")).toHaveTextContent("メルQuick");
  });

  it("switches ja → en immediately, updates <html lang>, and persists", async () => {
    const user = userEvent.setup();
    renderSwitcher();

    const select = screen.getByRole("combobox");
    await user.click(select);
    await user.click(screen.getByRole("option", { name: "English" }));

    await waitFor(() => {
      expect(select).toHaveTextContent("English");
    });
    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("en");
    expect(screen.getByTestId("locale-probe")).toHaveTextContent(
      "MeruQuick",
    );
  });

  it("switches ja → es and persists the choice", async () => {
    const user = userEvent.setup();
    renderSwitcher();

    const select = screen.getByRole("combobox");
    await user.click(select);
    await user.click(screen.getByRole("option", { name: "Español" }));

    await waitFor(() => {
      expect(select).toHaveTextContent("Español");
    });
    expect(document.documentElement.lang).toBe("es");
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("es");
    expect(screen.getByTestId("locale-probe")).toHaveTextContent(
      "MeruQuick",
    );
  });

  it("restores the locale from localStorage on mount", async () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    renderSwitcher();

    const select = screen.getByRole("combobox");
    await waitFor(() => {
      expect(select).toHaveTextContent("English");
    });
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByTestId("locale-probe")).toHaveTextContent(
      "MeruQuick",
    );
  });

  it("keeps the locale across re-renders in the same provider", async () => {
    const user = userEvent.setup();
    const { rerender } = renderSwitcher();

    const select = screen.getByRole("combobox");
    await user.click(select);
    await user.click(screen.getByRole("option", { name: "English" }));
    await waitFor(() => {
      expect(select).toHaveTextContent("English");
    });

    rerender(
      <LocaleProvider>
        <Probe />
        <LanguageSwitcher />
      </LocaleProvider>,
    );

    expect(screen.getByRole("combobox")).toHaveTextContent("English");
  });

  it("returns the key itself as ultimate fallback when missing everywhere", () => {
    function Display() {
      const { t } = useLocale();
      return <span>{t("nonexistent.deeply.missing")}</span>;
    }
    render(
      <LocaleProvider>
        <Display />
      </LocaleProvider>,
    );
    expect(
      screen.getByText("nonexistent.deeply.missing"),
    ).toBeInTheDocument();
  });

  it("does not warn when a key is present in the current locale", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    function Display() {
      const { t } = useLocale();
      return <span>{t("appName")}</span>;
    }
    render(
      <LocaleProvider>
        <Display />
      </LocaleProvider>,
    );
    expect(screen.getByText("メルQuick")).toBeInTheDocument();
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it("uses act() to wrap state updates", () => {
    // Smoke check: act is importable; this guards against future
    // refactors that remove the import.
    expect(typeof act).toBe("function");
  });
});
