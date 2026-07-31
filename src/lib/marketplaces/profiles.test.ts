import { describe, expect, it } from "vitest";

import {
  getMarketplaceProfile,
  isMarketplaceProfileId,
  listMarketplaceProfiles,
  MARKETPLACE_PROFILE_IDS,
} from "./profiles";

describe("marketplace profiles", () => {
  it("exposes generic and mercari", () => {
    expect(MARKETPLACE_PROFILE_IDS).toEqual(["generic", "mercari"]);
  });

  it("returns the generic profile for 'generic'", () => {
    const profile = getMarketplaceProfile("generic");
    expect(profile.id).toBe("generic");
    expect(profile.maxTitleChars).toBe(80);
  });

  it("returns the mercari profile for 'mercari'", () => {
    const profile = getMarketplaceProfile("mercari");
    expect(profile.id).toBe("mercari");
    expect(profile.maxTitleChars).toBe(40);
  });

  it("falls back to generic for unknown profiles", () => {
    const profile = getMarketplaceProfile("unknown");
    expect(profile.id).toBe("generic");
  });

  it("lists exactly the registered profiles", () => {
    const list = listMarketplaceProfiles();
    expect(list).toHaveLength(2);
    expect(list.map((p) => p.id).sort()).toEqual(["generic", "mercari"]);
  });

  it("type guard accepts known ids and rejects others", () => {
    expect(isMarketplaceProfileId("generic")).toBe(true);
    expect(isMarketplaceProfileId("mercari")).toBe(true);
    expect(isMarketplaceProfileId("yahoo")).toBe(false);
  });
});
