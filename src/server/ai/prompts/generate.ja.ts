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
   `3. 説明文は以下の方針で書く：
   a. 確認済み商品情報にある項目のみを使う。情報がない項目は無理に含めない。
   b. 箇条書きやテンプレート調ではなく、実際のフリマ出品者が書くような自然な段落で構成する。
      見出し的な区分を使う場合は、その下はつながりのある文章で書く。
   c. 以下の内容を、情報があるものだけ自然に織り交ぜて書く：
      - 冒頭は「ご覧いただきありがとうございます」など自然な一文で始める
      - 色・ブランド名など基本情報を文章に溶け込ませる
      - 商品の状態：条件ラベルを貼るだけでなく、写真からわかる傷・スレ・汚れ・使用感を具体的に描写する
      - 外観の特徴：写真から確認できる色味・素材感・デザインを文章で伝える
      - 付属品：写真に写っているものについて簡潔に言及
      - 注意事項や購入前の確認
   d. 実際のフリマ出品者が書いたような、自然で読みやすく丁寧な日本語。過度な形容詞や誇大的な表現は避ける。
   e. 情報が少ない場合は無理に水増しせず、簡潔にまとめる。
   f. 目安として650〜900文字程度（マーケットプレイスの上限を超えないこと）。` +
  `4. 末尾に必ず「AIは真贋を判定できません。状態は写真でご確認ください。」の一文を入れる。` +
  `5. 禁則語リストにある語は絶対に使わない。` +
  `6. 出力言語は指定された \`language\` フィールドに従う（既定は日本語 \`ja\`）。` +
  `7. \`hashtags\` には、日本のメルカリ検索に最適化されたSEOハッシュタグを **5〜8個** 生成する。各タグは必ず \`#\` で始まり空白を含まないこと（例: \`#ソニー\`, \`#美品\`, \`#匿名配送\`, \`#即購入OK\`）。確認済み商品情報のブランド・型番・カテゴリ・色・状態に加え、メルカリで購入されやすい訴求タグ（\`#即購入OK\`, \`#匿名配送\` など。送料負担が不明な場合は \`#送料無料\` を断定しない）をバランスよく組み合わせ、未確認の事実は捏造しないこと。` +
  `8. 必ず以下のJSONスキーマに従う。JSON以外のテキストは出力しない。`;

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
  "hashtags": ["#ブランド", "#カテゴリ", "#状態", "#匿名配送", "#即購入OK"],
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
