import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type { ProductFormData } from "@/schemas/product";
import type { MarketplaceProfile } from "@/schemas/marketplace-profile";

export type TemplateQuestion = {
  id: string;
  labelKey: string;
  placeholderKey?: string;
  options?: string[];
};

export type TemplateId =
  | "formal"
  | "simple"
  | "urgent"
  | "electronics"
  | "fashion"
  | "collectibles";

export type DescriptionTemplate = {
  id: TemplateId;
  nameKey: string;
  category: "general" | "electronics" | "fashion" | "collectibles";
  questions: TemplateQuestion[];
  build: (args: {
    product: AnalyzeResult["detectedProduct"];
    formData: ProductFormData;
    answers: Record<string, string>;
    profile: MarketplaceProfile;
  }) => string;
};

function joinWithBreaks(items: readonly string[]): string {
  if (!items || items.length === 0) return "";
  return items.join("・");
}

function truncate(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return text.slice(0, maxChars - 1) + "…";
}



function conditionText(condition: string | null | undefined): string {
  switch (condition) {
    case "new":
      return "新品";
    case "like_new":
      return "未使用に近い";
    case "good":
      return "目立った傷や汚れなし";
    case "fair":
      return "やや傷や汚れあり";
    case "poor":
      return "傷や汚れあり";
    default:
      return "不明";
  }
}

function resolveAnswer(
  key: string,
  answers: Record<string, string>,
  fallback: string,
): string {
  return answers[key]?.trim() || fallback;
}

const templates: Record<TemplateId, DescriptionTemplate> = {
  formal: {
    id: "formal",
    nameKey: "template.formal.name",
    category: "general",
    questions: [
      {
        id: "purchaseYear",
        labelKey: "template.formal.qPurchaseYear",
        placeholderKey: "template.formal.qPurchaseYearPlaceholder",
      },
      {
        id: "usageFrequency",
        labelKey: "template.formal.qUsageFrequency",
        options: [
          "ほぼ毎日使用",
          "週数回使用",
          "月数回使用",
          "ほとんど使用していない",
        ],
      },
      {
        id: "operationConfirmed",
        labelKey: "template.formal.qOperationConfirmed",
        options: ["はい、動作確認済み", "未確認"],
      },
      {
        id: "sellerReason",
        labelKey: "template.formal.qSellerReason",
        placeholderKey: "template.formal.qSellerReasonPlaceholder",
      },
    ],
    build: ({ product, formData, answers, profile }) => {
      const brand = resolveAnswer("brand", formData as unknown as Record<string, string>, product.brand ?? "");
      const model = resolveAnswer("model", formData as unknown as Record<string, string>, product.model ?? "");
      const name = product.name ?? "商品";
      const condition = conditionText(product.condition);
      const conditionDetail = formData.conditionDetail ?? "";
      const included = joinWithBreaks(product.includedItems);
      const defects = joinWithBreaks(product.visibleDefects);
      const purchaseYear = answers.purchaseYear ?? "";
      const usage = answers.usageFrequency ?? "";
      const operation = answers.operationConfirmed ?? "";
      const reason = answers.sellerReason ?? "";

      let desc = `【商品名】${name}\n`;
      if (brand) desc += `【ブランド】${brand}\n`;
      if (model) desc += `【型号】${model}\n`;
      desc += `【状態】${condition}`;
      if (conditionDetail) desc += `（${conditionDetail}）`;
      desc += "\n";

      if (purchaseYear) desc += `【購入時期】${purchaseYear}\n`;
      if (usage) desc += `【使用頻度】${usage}\n`;
      if (operation) desc += `【動作確認】${operation}\n`;

      desc += `\n【商品の説明】\n`;
      if (reason) desc += `${reason}\n`;

      if (included) desc += `\n【配件】${included}\n`;
      if (defects && defects !== "目立つ傷なし") {
        desc += `【傷・汚れ】${defects}\n`;
      }

      desc += `\n※中古品のため、神経質な方のご購入はお控えください。\n`;
      desc += `※落札後のキャンセルは対応いたしかねます。`;

      return truncate(desc, profile.maxDescriptionChars);
    },
  },

  simple: {
    id: "simple",
    nameKey: "template.simple.name",
    category: "general",
    questions: [],
    build: ({ product, formData, profile }) => {
      const name = product.name ?? "商品";
      const brand = product.brand ?? "";
      const model = product.model ?? "";
      const condition = conditionText(product.condition);
      const conditionDetail = formData.conditionDetail ?? "";
      const included = joinWithBreaks(product.includedItems);

      let desc = `${name}`;
      if (brand) desc += ` ${brand}`;
      if (model) desc += ` ${model}`;
      desc += `\n状態: ${condition}`;
      if (conditionDetail) desc += `（${conditionDetail}）`;
      if (included) desc += `\n配件: ${included}`;

      return truncate(desc, profile.maxDescriptionChars);
    },
  },

  urgent: {
    id: "urgent",
    nameKey: "template.urgent.name",
    category: "general",
    questions: [
      {
        id: "sellerReason",
        labelKey: "template.urgent.qSellerReason",
        placeholderKey: "template.urgent.qSellerReasonPlaceholder",
      },
      {
        id: "desiredPrice",
        labelKey: "template.urgent.qDesiredPrice",
        placeholderKey: "template.urgent.qDesiredPricePlaceholder",
      },
      {
        id: "negotiable",
        labelKey: "template.urgent.qNegotiable",
        options: ["価格相談可", "عون取り置き済み", "即決価格あり"],
      },
    ],
    build: ({ product, formData, answers, profile }) => {
      const name = product.name ?? "商品";
      const condition = conditionText(product.condition);
      const reason = answers.sellerReason ?? "";
      const price = answers.desiredPrice ?? "";
      const negotiable = answers.negotiable ?? "";

      let desc = `📦${name}\n`;
      desc += `状態: ${condition}`;
      if (formData.conditionDetail) desc += `（${formData.conditionDetail}）`;
      desc += "\n";

      if (reason) desc += `${reason}\n`;
      if (price) desc += `💰 希望価格: ${price}円\n`;
      if (negotiable) desc += `➡️ ${negotiable}\n`;

      desc += `\n⚡お早くて困っているため、短期間での出品です。\n`;
      desc += `详细内容，请在商品页面确认。`;

      return truncate(desc, profile.maxDescriptionChars);
    },
  },

  electronics: {
    id: "electronics",
    nameKey: "template.electronics.name",
    category: "electronics",
    questions: [
      {
        id: "simLock",
        labelKey: "template.electronics.qSimLock",
        options: ["SIMロックあり", "SIMロックなし（解除済み）", "的情况不明"],
      },
      {
        id: "batteryHealth",
        labelKey: "template.electronics.qBatteryHealth",
        options: ["90%以上", "80〜90%", "80%未満", "確認していません"],
      },
      {
        id: "operationConfirmed",
        labelKey: "template.electronics.qOperationConfirmed",
        options: ["すべての機能確認済み", "一部機能確認済み", "未確認"],
      },
      {
        id: "carrier",
        labelKey: "template.electronics.qCarrier",
        placeholderKey: "template.electronics.qCarrierPlaceholder",
      },
    ],
    build: ({ product, formData, answers, profile }) => {
      const name = product.name ?? "商品";
      const brand = product.brand ?? "";
      const model = product.model ?? "";
      const color = product.color ?? "";
      const condition = conditionText(product.condition);
      const conditionDetail = formData.conditionDetail ?? "";
      const included = joinWithBreaks(product.includedItems);
      const defects = joinWithBreaks(product.visibleDefects);
      const simLock = answers.simLock ?? "";
      const battery = answers.batteryHealth ?? "";
      const operation = answers.operationConfirmed ?? "";
      const carrier = answers.carrier ?? "";

      let desc = `【商品名】${name}\n`;
      if (brand) desc += `【ブランド】${brand}\n`;
      if (model) desc += `【型号】${model}\n`;
      if (color) desc += `【颜色】${color}\n`;
      desc += `【状態】${condition}`;
      if (conditionDetail) desc += `（${conditionDetail}）`;
      desc += "\n";

      if (simLock) desc += `【SIMロック】${simLock}\n`;
      if (battery) desc += `【バッテリー】${battery}\n`;
      if (carrier) desc += `【対応キャリア】${carrier}\n`;
      if (operation) desc += `【動作確認】${operation}\n`;

      if (included) desc += `\n【配件】${included}\n`;
      if (defects && defects !== "目立つ傷なし") {
        desc += `【傷・汚れ】${defects}\n`;
      }

      desc += `\n※中古品のため、すべての機能はご要望に添えない場合があります。\n`;
      desc += `※落札後のキャンセルは対応いたしかねます。`;

      return truncate(desc, profile.maxDescriptionChars);
    },
  },

  fashion: {
    id: "fashion",
    nameKey: "template.fashion.name",
    category: "fashion",
    questions: [
      {
        id: "sizeLabel",
        labelKey: "template.fashion.qSizeLabel",
        placeholderKey: "template.fashion.qSizeLabelPlaceholder",
      },
      {
        id: "wearFrequency",
        labelKey: "template.fashion.qWearFrequency",
        options: ["ほぼ毎日使用", "週数回使用", "月数回使用", "ほとんど使用していない"],
      },
      {
        id: "material",
        labelKey: "template.fashion.qMaterial",
        placeholderKey: "template.fashion.qMaterialPlaceholder",
      },
      {
        id: "flaws",
        labelKey: "template.fashion.qFlaws",
        placeholderKey: "template.fashion.qFlawsPlaceholder",
      },
    ],
    build: ({ product, formData, answers, profile }) => {
      const name = product.name ?? "商品";
      const brand = product.brand ?? "";
      const size = product.size ?? "";
      const color = product.color ?? "";
      const condition = conditionText(product.condition);
      const conditionDetail = formData.conditionDetail ?? "";
      const included = joinWithBreaks(product.includedItems);
      const sizeLabel = answers.sizeLabel ?? (size ? `サイズ: ${size}` : "");
      const wear = answers.wearFrequency ?? "";
      const material = answers.material ?? "";
      const flaws = answers.flaws ?? "";

      let desc = `【商品名】${name}\n`;
      if (brand) desc += `【ブランド】${brand}\n`;
      if (sizeLabel) desc += `【サイズ】${sizeLabel}\n`;
      if (color) desc += `【颜色】${color}\n`;
      desc += `【状態】${condition}`;
      if (conditionDetail) desc += `（${conditionDetail}）`;
      desc += "\n";

      if (wear) desc += `【着用頻度】${wear}\n`;
      if (material) desc += `【素材】${material}\n`;
      if (flaws) desc += `【瑕疵】${flaws}\n`;

      if (included) desc += `\n【配件】${included}\n`;

      desc += `\n※中古品のため、神経質な方のご購入はお控えください。\n`;
      desc += `※落札後のキャンセルは対応いたしかねます。`;

      return truncate(desc, profile.maxDescriptionChars);
    },
  },

  collectibles: {
    id: "collectibles",
    nameKey: "template.collectibles.name",
    category: "collectibles",
    questions: [
      {
        id: "acquisitionYear",
        labelKey: "template.collectibles.qAcquisitionYear",
        placeholderKey: "template.collectibles.qAcquisitionYearPlaceholder",
      },
      {
        id: "storageCondition",
        labelKey: "template.collectibles.qStorageCondition",
        options: ["専用ケース保管", "箱に入れて保管", "そのまま保管"],
      },
      {
        id: "authenticity",
        labelKey: "template.collectibles.qAuthenticity",
        options: ["正規品", "複製品", "判別不能"],
      },
      {
        id: "rarity",
        labelKey: "template.collectibles.qRarity",
        placeholderKey: "template.collectibles.qRarityPlaceholder",
      },
    ],
    build: ({ product, formData, answers, profile }) => {
      const name = product.name ?? "商品";
      const brand = product.brand ?? "";
      const model = product.model ?? "";
      const condition = conditionText(product.condition);
      const conditionDetail = formData.conditionDetail ?? "";
      const included = joinWithBreaks(product.includedItems);
      const defects = joinWithBreaks(product.visibleDefects);
      const year = answers.acquisitionYear ?? "";
      const storage = answers.storageCondition ?? "";
      const authenticity = answers.authenticity ?? "";
      const rarity = answers.rarity ?? "";

      let desc = `【商品名】${name}\n`;
      if (brand) desc += `【ブランド】${brand}\n`;
      if (model) desc += `【型号】${model}\n`;
      desc += `【状態】${condition}`;
      if (conditionDetail) desc += `（${conditionDetail}）`;
      desc += "\n";

      if (year) desc += `【購入・取得時期】${year}\n`;
      if (storage) desc += `【保管状態】${storage}\n`;
      if (authenticity) desc += `【本物認証】${authenticity}\n`;
      if (rarity) desc += `【稀少性・特殊性】${rarity}\n`;

      if (included) desc += `\n【配件・附属品】${included}\n`;
      if (defects && defects !== "目立つ傷なし") {
        desc += `【傷・汚れ】${defects}\n`;
      }

      desc += `\n※中古品のため神経質な方のご購入はお控えください。\n`;
      desc += `※AIは真贋を断定できません。落札後のキャンセルには対応いたしかねます。`;

      return truncate(desc, profile.maxDescriptionChars);
    },
  },
};

export function listTemplates(): DescriptionTemplate[] {
  return Object.values(templates);
}

export function getTemplate(id: TemplateId): DescriptionTemplate {
  return templates[id];
}

export function buildDescription(
  templateId: TemplateId,
  args: {
    product: AnalyzeResult["detectedProduct"];
    formData: ProductFormData;
    answers: Record<string, string>;
    profile: MarketplaceProfile;
  },
): string {
  const template = templates[templateId];
  if (!template) return "";
  return template.build(args);
}

export type { AnalyzeResult, ProductFormData, MarketplaceProfile };
