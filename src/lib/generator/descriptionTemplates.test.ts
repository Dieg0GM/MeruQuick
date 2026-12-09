import { describe, expect, it } from "vitest";

import {
  buildDescription,
  getTemplate,
  listTemplates,
  type TemplateId,
} from "./descriptionTemplates";

const makeProfile = (maxDesc = 2000) => ({
  id: "generic",
  maxTitleChars: 80,
  maxDescriptionChars: maxDesc,
  maxKeywords: 15,
  styleHints: "",
  prohibitedTerms: [],
  outputLanguageHint: "ja",
});

const makeProduct = (overrides = {}) => ({
  name: "iPhone 15 Pro",
  brand: "Apple",
  model: "A3090",
  category: "スマートフォン本体",
  color: "ナチュラルチタニウム",
  size: "256GB",
  condition: "like_new" as const,
  includedItems: ["箱", "充電ケーブル"],
  visibleDefects: [] as string[],
  ...overrides,
});

const makeFormData = (overrides = {}) => ({
  conditionDetail: "画面に保護シートあり",
  ...overrides,
});

describe("descriptionTemplates", () => {
  describe("listTemplates", () => {
    it("returns exactly 6 templates", () => {
      const all = listTemplates();
      expect(all).toHaveLength(6);
    });

    it("contains every template id", () => {
      const ids = listTemplates().map((t) => t.id);
      const expected: TemplateId[] = [
        "formal",
        "simple",
        "urgent",
        "electronics",
        "fashion",
        "collectibles",
      ];
      expect(ids).toEqual(expected);
    });
  });

  describe("getTemplate", () => {
    it("returns the template for a valid id", () => {
      const t = getTemplate("simple");
      expect(t.id).toBe("simple");
      expect(t.category).toBe("general");
    });

    it("returns undefined for an unknown id", () => {
      expect(getTemplate("unknown" as TemplateId)).toBeUndefined();
    });
  });

  describe("buildDescription — simple template", () => {
    const profile = makeProfile();

    it("generates a description with product name", () => {
      const result = buildDescription("simple", {
        product: makeProduct({ name: "Nintendo Switch" }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("Nintendo Switch");
    });

    it("includes brand when present", () => {
      const result = buildDescription("simple", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("Apple");
    });

    it("includes condition text in Japanese", () => {
      const result = buildDescription("simple", {
        product: makeProduct({ condition: "good" }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("目立った傷や汚れなし");
    });

    it("includes conditionDetail from formData", () => {
      const result = buildDescription("simple", {
        product: makeProduct(),
        formData: makeFormData({ conditionDetail: "画面に使用感あり" }),
        answers: {},
        profile,
      });
      expect(result).toContain("画面に使用感あり");
    });

    it("includes included items joined with ・", () => {
      const result = buildDescription("simple", {
        product: makeProduct({ includedItems: ["箱", "説明書類", "充電アダプター"] }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("箱・説明書類・充電アダプター");
    });

    it("returns empty string for unknown template id", () => {
      const result = buildDescription("unknown" as TemplateId, {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toBe("");
    });

    it("handles product with null fields gracefully", () => {
      const result = buildDescription("simple", {
        product: makeProduct({ brand: null, model: null, color: null }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toBeTruthy();
      expect(result).toContain("iPhone 15 Pro");
    });

    it("handles empty includedItems", () => {
      const result = buildDescription("simple", {
        product: makeProduct({ includedItems: [] }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).not.toContain("配件:");
    });

    it("handles empty visibleDefects", () => {
      const result = buildDescription("simple", {
        product: makeProduct({ visibleDefects: [] }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toBeTruthy();
    });
  });

  describe("buildDescription — formal template", () => {
    const profile = makeProfile();

    it("uses answers.purchaseYear when provided", () => {
      const result = buildDescription("formal", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { purchaseYear: "2023年" },
        profile,
      });
      expect(result).toContain("2023年");
    });

    it("uses answers.usageFrequency when provided", () => {
      const result = buildDescription("formal", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { usageFrequency: "週数回使用" },
        profile,
      });
      expect(result).toContain("週数回使用");
    });

    it("uses answers.operationConfirmed when provided", () => {
      const result = buildDescription("formal", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { operationConfirmed: "はい、動作確認済み" },
        profile,
      });
      expect(result).toContain("はい、動作確認済み");
    });

    it("uses answers.sellerReason when provided", () => {
      const result = buildDescription("formal", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { sellerReason: " استخدامه不再需要" },
        profile,
      });
      expect(result).toContain(" استخدامه不再需要");
    });

    it("omits optional sections when answers are empty", () => {
      const result = buildDescription("formal", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).not.toContain("【購入時期】");
      expect(result).not.toContain("【使用頻度】");
    });
  });

  describe("buildDescription — urgent template", () => {
    const profile = makeProfile();

    it("uses answers.desiredPrice", () => {
      const result = buildDescription("urgent", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { desiredPrice: "85000" },
        profile,
      });
      expect(result).toContain("85000");
    });

    it("uses answers.negotiable", () => {
      const result = buildDescription("urgent", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { negotiable: "価格相談可" },
        profile,
      });
      expect(result).toContain("価格相談可");
    });

    it("includes 短期間での出品 note", () => {
      const result = buildDescription("urgent", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("短期間での出品");
    });
  });

  describe("buildDescription — electronics template", () => {
    const profile = makeProfile();

    it("includes simLock answer", () => {
      const result = buildDescription("electronics", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { simLock: "SIMロックなし（解除済み）" },
        profile,
      });
      expect(result).toContain("SIMロックなし（解除済み）");
    });

    it("includes batteryHealth answer", () => {
      const result = buildDescription("electronics", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { batteryHealth: "90%以上" },
        profile,
      });
      expect(result).toContain("90%以上");
    });

    it("includes color when present", () => {
      const result = buildDescription("electronics", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("ナチュラルチタニウム");
    });

    it("includes carrier answer when provided", () => {
      const result = buildDescription("electronics", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { carrier: "SoftBank" },
        profile,
      });
      expect(result).toContain("SoftBank");
    });
  });

  describe("buildDescription — fashion template", () => {
    const profile = makeProfile();

    it("uses sizeLabel answer over product.size", () => {
      const result = buildDescription("fashion", {
        product: makeProduct({ size: "M" }),
        formData: makeFormData(),
        answers: { sizeLabel: "着丈64cm 裄丈84cm" },
        profile,
      });
      expect(result).toContain("着丈64cm 裄丈84cm");
      expect(result).not.toContain("【サイズ】M");
    });

    it("uses wearFrequency answer", () => {
      const result = buildDescription("fashion", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { wearFrequency: "ほとんど使用していない" },
        profile,
      });
      expect(result).toContain("ほとんど使用していない");
    });

    it("uses material answer", () => {
      const result = buildDescription("fashion", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { material: "コットン100%" },
        profile,
      });
      expect(result).toContain("コットン100%");
    });
  });

  describe("buildDescription — collectibles template", () => {
    const profile = makeProfile();

    it("uses answers.acquisitionYear", () => {
      const result = buildDescription("collectibles", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { acquisitionYear: "1998年" },
        profile,
      });
      expect(result).toContain("1998年");
    });

    it("uses answers.storageCondition", () => {
      const result = buildDescription("collectibles", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { storageCondition: "専用ケース保管" },
        profile,
      });
      expect(result).toContain("専用ケース保管");
    });

    it("uses answers.authenticity", () => {
      const result = buildDescription("collectibles", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { authenticity: "正規品" },
        profile,
      });
      expect(result).toContain("正規品");
    });

    it("includes rarity answer", () => {
      const result = buildDescription("collectibles", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: { rarity: "初回限定版" },
        profile,
      });
      expect(result).toContain("初回限定版");
    });

    it("includes AI authenticity disclaimer", () => {
      const result = buildDescription("collectibles", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain("AIは真贋を断定できません");
    });
  });

  describe("truncation", () => {
    it("truncates description to maxDescriptionChars", () => {
      const shortProfile = makeProfile(50);
      const result = buildDescription("simple", {
        product: makeProduct({ name: "非常に長い商品名のテストですこれは50文字を超えます" }),
        formData: makeFormData(),
        answers: {},
        profile: shortProfile,
      });
      expect(result.length).toBeLessThanOrEqual(50);
      expect(result.endsWith("…")).toBe(true);
    });

    it("does not truncate when under limit", () => {
      const longProfile = makeProfile(4000);
      const result = buildDescription("simple", {
        product: makeProduct(),
        formData: makeFormData(),
        answers: {},
        profile: longProfile,
      });
      expect(result.length).toBeLessThan(4000);
    });

    it("truncates at mercari maxDescriptionChars (1000)", () => {
      const mercariProfile = {
        ...makeProfile(),
        id: "mercari" as const,
        maxDescriptionChars: 1000,
      };
      const result = buildDescription("formal", {
        product: makeProduct(),
        formData: makeFormData({ conditionDetail: "a".repeat(500) }),
        answers: { sellerReason: "b".repeat(500), purchaseYear: "c".repeat(100) },
        profile: mercariProfile,
      });
      expect(result.length).toBeLessThanOrEqual(1000);
    });
  });

  describe("conditionText mapping", () => {
    const profile = makeProfile();

    it.each([
      ["new", "新品"],
      ["like_new", "未使用に近い"],
      ["good", "目立った傷や汚れなし"],
      ["fair", "やや傷や汚れあり"],
      ["poor", "傷や汚れあり"],
      [null, "不明"],
      [undefined, "不明"],
    ])("condition %p → %p", (input, expected) => {
      const result = buildDescription("simple", {
        product: makeProduct({ condition: input as "new" | "like_new" | "good" | "fair" | "poor" | null }),
        formData: makeFormData(),
        answers: {},
        profile,
      });
      expect(result).toContain(expected);
    });
  });
});
