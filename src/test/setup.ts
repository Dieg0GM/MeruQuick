import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach } from "vitest";
import { cleanup } from "@testing-library/react";

beforeEach(() => {
  if (typeof window !== "undefined") {
    window.localStorage.clear();
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = "ja";
  }
});

afterEach(() => {
  cleanup();
});
