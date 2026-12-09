import { describe, expect, it } from "vitest";

import {
  formatBytes,
  validateImageBatch,
  validateImageFile,
} from "./validate";

function makeFile(name: string, type: string, size: number): File {
  // jsdom doesn't provide a real File size from `new File([blob])` for
  // synthetic content. We monkey-patch `size` for the test fixture.
  const file = new File([new Uint8Array(Math.max(1, size))], name, { type });
  Object.defineProperty(file, "size", { value: size, configurable: true });
  return file;
}

describe("validateImageFile", () => {
  it("accepts a JPEG under the limit", () => {
    const file = makeFile("a.jpg", "image/jpeg", 1024);
    expect(validateImageFile(file)).toBeNull();
  });

  it("rejects an unsupported mime type", () => {
    const file = makeFile("a.gif", "image/gif", 1024);
    const err = validateImageFile(file);
    expect(err).not.toBeNull();
    expect(err?.code).toBe("unsupported_type");
  });

  it("rejects a file over the size limit", () => {
    const file = makeFile("big.jpg", "image/jpeg", 11 * 1024 * 1024);
    const err = validateImageFile(file, { maxBytes: 10 * 1024 * 1024 });
    expect(err?.code).toBe("too_large");
  });

  it("rejects an empty file", () => {
    const file = makeFile("empty.jpg", "image/jpeg", 0);
    const err = validateImageFile(file);
    expect(err?.code).toBe("empty_file");
  });
});

describe("validateImageBatch", () => {
  it("rejects a batch that exceeds the remaining slots", () => {
    const files = [
      makeFile("a.jpg", "image/jpeg", 100),
      makeFile("b.jpg", "image/jpeg", 100),
    ];
    const errors = validateImageBatch(files, {
      maxCount: 8,
      currentCount: 7,
    });
    expect(errors.some((e) => e.code === "too_many")).toBe(true);
  });

  it("returns no errors for a valid small batch", () => {
    const files = [
      makeFile("a.jpg", "image/jpeg", 100),
      makeFile("b.png", "image/png", 100),
    ];
    expect(validateImageBatch(files)).toEqual([]);
  });
});

describe("formatBytes", () => {
  it("formats bytes, KB, and MB", () => {
    expect(formatBytes(500)).toBe("500 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
    expect(formatBytes(5 * 1024 * 1024)).toBe("5.0 MB");
  });
});
