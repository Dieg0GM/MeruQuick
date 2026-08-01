import type { GenerateRequest, ListingResult } from "@/schemas/ai-generation";
import type { MarketplaceProfile } from "@/schemas/marketplace-profile";

import type { ChatPrompt } from "./types";

/**
 * Stage B (generation) prompt, in Japanese (D-016).
 *
 * The AI receives the *confirmed* Stage A analysis plus the
 * style/language/marketplaceProfile to apply. It produces
 * a listing ready for the user to copy into a marketplace.
 *
 * Constraints:
 *  - D-009: images are NOT passed in. The AI must not invent
 *    what isn't in the analysis.
 *  - D-016: title and description in Japanese.
 *  - D-017: no authenticity claims. Append the standard
 *    "AIは真贋を判定できません" line at the end of the
 *    description.
 *  - D-022: respect `maxTitleChars`, `maxDescriptionChars`,
 *    `maxKeywords` from the profile. The provider truncates
 *    defensively after parsing, but the prompt asks for
 *    compliance.
 *  - D-030: prohibited terms must not appear.
 *  - Output MUST be valid JSON matching `listingResultSchema`.
 */
export interface GeneratePromptInput {
  request: GenerateRequest;
  profile: MarketplaceProfile;
}

const GENERATE_SYSTEM = `あなたは日本のフリマ・オークションサイト向けに出品文を書くコピーライターです。` +
  `すでにユーザーとAIが確認した「商品情報」をもとに、マーケットプレイス向けのタイトル・説明・キーワードを生成します。

# 厳守ルール
1. 与えられた「確認済み商品情報」にない具体的事実（型番・年式・素材・製造国など）を **捏造しない**。` +
  `2. タイトルはマーケットプレイスが許す最大文字数以内で、結論が伝わる言葉を選ぶ。` +
  `3. 説明は「状態」「サイズ・色」「動作確認結果」「発送・注意事項」を中心に、過度な形容詞を避ける。` +
  `4. 末尾に必ず「AIは真贋を判定できません。状態は写真でご確認ください。」の一文を入れる。` +
  `5. 禁則語リストにある語は絶対に使わない。` +
  `6. 出力言語は指定された \`language\` フィールドに従う（既定は日本語 \`ja\`）。` +
  `7. 必ず以下のJSONスキーマに従う。JSON以外のテキストは出力しない。`;

function buildGenerateUser(input: GeneratePromptInput): string {
  const { request, profile } = input;
  const analysisJson = JSON.stringify(request.analysis, null, 2);
  return [
    `# マーケットプレイスプロファイル`,
    `- id: ${profile.id}`,
    `- 出力言語ヒント: ${profile.outputLanguageHint}`,
    `- スタイル指針: ${profile.styleHints}`,
    `- 禁則語: ${profile.prohibitedTerms.join("、")}`,
    `- タイトル上限: ${profile.maxTitleChars} 文字`,
    `- 説明上限: ${profile.maxDescriptionChars} 文字`,
    `- キーワード上限: ${profile.maxKeywords} 個`,
    "",
    "# スタイルと言語",
    `- style: ${request.style}`,
    `- language: ${request.language}`,
    "",
    "# 確認済み商品情報 (Stage A の結果。ユーザーが確認・修正済み)",
    "```json",
    analysisJson,
    "```",
    "",
    "# 出力JSONスキーマ",
    "```json",
    GENERATE_OUTPUT_JSON_HINT,
    "```",
    "",
    "JSONのみを出力してください。",
  ].join("\n");
}

const GENERATE_OUTPUT_JSON_HINT = `{
  "title": "string (1〜maxTitleChars文字)",
  "description": "string (1〜maxDescriptionChars文字)",
  "keywords": ["string (maxKeywords個まで)"],
  "style": "standard|professional|friendly",
  "language": "string",
  "marketplaceProfile": "string"
}`;

export function buildGeneratePrompt(
  input: GeneratePromptInput,
): ChatPrompt {
  return {
    system: GENERATE_SYSTEM,
    user: buildGenerateUser(input),
  };
}

export type GeneratePromptOutput = ListingResult;
