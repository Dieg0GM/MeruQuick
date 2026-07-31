import { describe, expect, it, vi } from "vitest";

import { compressImage } from "./clientCompress";

// The library uses canvas + Web Workers; jsdom doesn't provide
// them. For Phase 2 the contract is verified via a mock; the real
// pipeline runs in the browser.

vi.mock("browser-image-compression", () => ({
  default: vi.fn(async (file: File) => {
    return new File([new Uint8Array(10)], file.name, { type: file.type });
  }),
}));

describe("compressImage", () => {
  it("returns a File with the requested mime type", async () => {
    const input = new File([new Uint8Array(100)], "photo.jpg", {
      type: "image/jpeg",
    });
    const out = await compressImage(input, { fileType: "image/webp" });
    expect(out.type).toBe("image/webp");
    expect(out.name.endsWith(".webp")).toBe(true);
  });

  it("defaults to webp when no options are passed", async () => {
    const input = new File([new Uint8Array(100)], "photo.png", {
      type: "image/png",
    });
    const out = await compressImage(input);
    expect(out.type).toBe("image/webp");
    expect(out.name.endsWith(".webp")).toBe(true);
  });
});
