import type {
  ListingResult,
  RegenerateRequest,
  RegenerateTarget,
  Style,
} from "@/schemas/ai-generation";
import type { MarketplaceProfile } from "@/schemas/marketplace-profile";

import type { ChatPrompt } from "./types";

/**
 * Stage B partial regeneration prompt.
 *
 * The user keeps the existing listing for some fields and
 * asks for a fresh take on others (D-033). We do NOT pass
 * images (D-009): the analysis is already confirmed.
 *
 * The `target` field narrows what to rewrite:
 *   - "title"        → only title
 *   - "description"  → only description
 *   - "keywords"     → only keywords
 *   - "all"          → everything (a full re-write)
 *
 * Non-targeted fields in the AI response are validated but
 * the provider discards them and keeps the `currentListing`
 * value (so the user sees a single field change, not a
 * silent rewrite of everything).
 */
export interface RegeneratePromptInput {
  request: RegenerateRequest;
  profile: MarketplaceProfile;
}

function describeTarget(target: RegenerateTarget): string {
  switch (target) {
    case "title":
      return "**title のみ** を書き直してください。description と keywords はそのまま返してください（変更禁止）。";
    case "description":
      return "**description のみ** を書き直してください。title と keywords はそのまま返してください（変更禁止）。";
    case "keywords":
      return "**keywords（および hashtags がある場合は hashtags）のみ** を書き直してください。title と description はそのまま返してください（変更禁止）。";
    case "all":
      return "title / description / keywords / hashtags すべてを書き直してください。";
  }
}

const REGENERATE_SYSTEM = `あなたは出品文を改善するコピーライターです。ユーザーから「一部分だけ書き直してほしい」` +
  `という依頼が来るので、**対象フィールドのみ** を更新し、それ以外は一切変更せずに出力してください。

# 厳守ルール
1. 出力は指定されたJSONスキーマに従う。JSON以外を一切出力しない。` +
  `2. 禁則語は絶対に使わない。` +
   `3. description を書き直す場合は以下の方針で書く：
   a. 確認済み商品情報にある項目のみを使う。情報がない項目は無理に含めない。
   b. 箇条書きやテンプレート調ではなく、実際のフリマ出品者のような自然な段落で書く。
      写真からわかる状態・色・傷・付属品などを文章に自然に織り交ぜる。
   c. 情報が少ない場合は簡潔にまとめ、無理な水増しをしない。
   d. 「AIは真贋を判定できません。状態は写真でご確認ください。」を末尾に必ず含める。` +
  `4. マーケットプレイスプロファイルの文字数・キーワード数制限を守る。`;

function buildRegenerateUser(input: RegeneratePromptInput): string {
  const { request, profile } = input;
  const analysisJson = JSON.stringify(request.analysis, null, 2);
  const currentJson = JSON.stringify(request.currentListing, null, 2);
  return [
    `# マーケットプレイスプロファイル`,
    `- id: ${profile.id}`,
    `- スタイル指針: ${profile.styleHints}`,
    `- 禁則語: ${profile.prohibitedTerms.join("、")}`,
    `- タイトル上限: ${profile.maxTitleChars} 文字`,
    `- 説明上限: ${profile.maxDescriptionChars} 文字`,
    `- キーワード上限: ${profile.maxKeywords} 個`,
    "",
    "# スタイルと言語",
    `- style: ${request.style as Style}`,
    `- language: ${request.language}`,
    "",
    "# 確認済み商品情報 (Stage A の結果)",
    "```json",
    analysisJson,
    "```",
    "",
    "# 現在のリスティング",
    "```json",
    currentJson,
    "```",
    "",
    `# ターゲット: ${request.target}`,
    describeTarget(request.target),
    "",
    "# 出力JSONスキーマ",
    "```json",
    REGENERATE_OUTPUT_JSON_HINT,
    "```",
    "",
    "JSONのみを出力してください。",
  ].join("\n");
}

const REGENERATE_OUTPUT_JSON_HINT = `{
  "title": "string",
  "description": "string",
  "keywords": ["string"],
  "hashtags": ["#タグ1", "#タグ2", "#タグ3", "#タグ4", "#タグ5"],
  "style": "standard|professional|friendly",
  "language": "string",
  "marketplaceProfile": "string"
}`;

export function buildRegeneratePrompt(
  input: RegeneratePromptInput,
): ChatPrompt {
  return {
    system: REGENERATE_SYSTEM,
    user: buildRegenerateUser(input),
  };
}

export type RegeneratePromptOutput = ListingResult;
