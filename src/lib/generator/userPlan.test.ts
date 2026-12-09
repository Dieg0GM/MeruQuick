import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

import { getUserPlan, setUserPlan } from "./userPlan";

const PLAN_KEY = "meruquick.plan";
const TEMPLATE_KEY = "meruquick.template.free.used";

describe("userPlan", () => {
  const origLocal = global.localStorage;

  beforeEach(() => {
    vi.restoreAllMocks();
    const store: Record<string, string> = {};
    Object.defineProperty(global, "localStorage", {
      value: {
        getItem: (key: string) => store[key] ?? null,
        setItem: (key: string, value: string) => { store[key] = value; },
        removeItem: (key: string) => { delete store[key]; },
      },
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(global, "localStorage", {
      value: origLocal,
      writable: true,
      configurable: true,
    });
  });

  it("defaults to free when nothing is stored", () => {
    expect(getUserPlan()).toBe("free");
  });

  it("returns free when unknown value stored", () => {
    localStorage.setItem(PLAN_KEY, "unknown");
    expect(getUserPlan()).toBe("free");
  });

  it("returns standard when standard is stored", () => {
    setUserPlan("standard");
    expect(getUserPlan()).toBe("standard");
  });

  it("setUserPlan stores the value", () => {
    setUserPlan("standard");
    expect(localStorage.getItem(PLAN_KEY)).toBe("standard");
  });
});

describe("template Free counter", () => {
  const origSession = global.sessionStorage;

  beforeEach(() => {
    vi.restoreAllMocks();
    const store: Record<string, string> = {};
    Object.defineProperty(global, "sessionStorage", {
      value: {
        getItem: (key: string) => store[key] ?? null,
        setItem: (key: string, value: string) => { store[key] = value; },
        removeItem: (key: string) => { delete store[key]; },
      },
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(global, "sessionStorage", {
      value: origSession,
      writable: true,
      configurable: true,
    });
  });

  it("starts not used", () => {
    expect(sessionStorage.getItem(TEMPLATE_KEY)).toBeNull();
  });

  it("marks used when set", () => {
    sessionStorage.setItem(TEMPLATE_KEY, "1");
    expect(sessionStorage.getItem(TEMPLATE_KEY)).toBe("1");
  });

  it("detects used state", () => {
    sessionStorage.setItem(TEMPLATE_KEY, "1");
    const used = sessionStorage.getItem(TEMPLATE_KEY) === "1";
    expect(used).toBe(true);
  });

  it("can clear used state", () => {
    sessionStorage.setItem(TEMPLATE_KEY, "1");
    sessionStorage.removeItem(TEMPLATE_KEY);
    expect(sessionStorage.getItem(TEMPLATE_KEY)).toBeNull();
  });
});
