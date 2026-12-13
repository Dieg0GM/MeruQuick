import type { AnalyzeRequest, AnalyzeResult } from "@/schemas/ai-analysis";
import type { MarketplaceProfile } from "@/schemas/marketplace-profile";

import type { ChatPrompt } from "./types";

/**
 * Stage A (analysis) prompt, in Japanese (D-016).
 *
 * The AI receives N product images plus any form data the
 * user already filled. Its job is to extract what it can
 * SEE and DEclare what it cannot, never to invent. The
 * output is reviewed and edited by the user before Stage B
 * runs.
 *
 * Constraints:
 *  - D-003: only describe what is visible or declared; mark
 *    missing fields as null.
 *  - D-016: respond in Japanese.
 *  - D-017: no authenticity claims. The Japanese phrase
 *    "AIは真贋を判定できません" is mandatory in `warnings`.
 *  - D-022: respect the marketplace profile's
 *    `styleHints` and `prohibitedTerms` in the surrounding
 *    copy, but analysis output itself is profile-agnostic.
 *  - Output MUST be valid JSON matching `analyzeResultSchema`.
 */
export interface AnalyzePromptInput {
  request: AnalyzeRequest;
  profile: MarketplaceProfile;
  imageCount: number;
}

const ANALYZE_SYSTEM = `あなたは出品者向けの写真解析アシスタントです。役割は「商品画像と入力情報をもとに、出品者がレビュー・修正できる下書きを作ること」です。

# 厳守ルール
1. 画像と入力情報に **書かれている / 写っている** 事実だけを書く。推測で具体的なブランド名・型番・製造年・真贋などを捏造しない。
2. 画像から読み取れない、または入力にない項目は \`null\` にする（無理に空文字で埋めない）。
3. 「新品未使用」「正規品保証」「本物保証」「偽物」「コピー品」などの **真贋を匂わせる語** は絶対に出力しない。` +
  `代わりに \`warnings\` に「AIは真贋を判定できません。状態は写真でご確認ください。」を必ず含める。` +
  `4. JSON以外のテキスト（解説・前置き・\`\`\` など）を **一切出力しない**。` +
  `5. 出力は必ず以下のJSONスキーマに正確に従う。フィールド名・型・大文字小文字を厳守する。`;

function buildAnalyzeUser(input: AnalyzePromptInput): string {
  const { request, profile, imageCount } = input;
  const formJson = JSON.stringify(request.formData, null, 2);
  return [
    `# 入力`,
    `- 出品プロファイル: ${profile.id}`,
    `- プロファイル指針: ${profile.styleHints}`,
    `- 禁則語: ${profile.prohibitedTerms.join("、")}`,
    `- 画像枚数: ${imageCount}`,
    `- ユーザー入力フォーム:`,
    "```json",
    formJson,
    "```",
    "",
    "# 出力JSONスキーマ (このキーをすべて含めること)",
    "```json",
    ANALYZE_OUTPUT_JSON_HINT,
    "```",
    "",
    "# 指示",
    "- 画像を1枚ずつ確認し、画像から読み取れる情報を優先する。",
    "- フォームに値がある場合はフォームを信頼する。ただし画像と矛盾する場合は画像を優先し、warningsに記録する。",
    "- `confidence` は 0.0〜1.0。画像で明確に判断できれば 0.85以上、推測なら 0.5以下、入力に依存して画像に手がかりがないものは 0.3以下。",
    "- `missingInformation` は出品前に確認したほうがよい質問（動作確認、付属品の欠品、傷の状態 など）。",
    "- `recommendedPhotos` には「商品の裏側」「シリアル番号やタグ」「付属品の全体像」など、+1枚あった方が売れ行きが伸びるアングルを2〜3件。",
    "- `detectedFlaws` には、写真から視認できる具体的な傷・スレ・汚れ・使用感・色褪せ・付属品欠品などを簡潔に列挙する（見当たらない場合は空配列 `[]`、推測や捏造は禁止）。",
    "- `policyAlerts` には、日本のメルカリ出品規約に関する予防的な注意喚起を該当する場合のみ記載する（例: リチウムイオン電池・モバイルバッテリーのPSEマーク確認・陸送注意、スマホ/タブレットのIMEI記載・ネットワーク利用制限確認、開封済みコスメ・香水・食品の規約確認、医療機器や出品禁止物に該当しないかの確認）。該当しない場合は空配列 `[]`。",
    "",
    "JSONのみを出力してください。",
  ].join("\n");
}

const ANALYZE_OUTPUT_JSON_HINT = `{
  "detectedProduct": {
    "name": "string|null",
    "brand": "string|null",
    "model": "string|null",
    "category": "string|null",
    "color": "string|null",
    "size": "string|null",
    "condition": "new|like_new|good|fair|poor|null",
    "includedItems": ["string"],
    "visibleDefects": ["string"]
  },
  "confidence": {
    "product": 0.0,
    "brand": 0.0,
    "model": 0.0,
    "condition": 0.0
  },
  "warnings": ["string"],
  "missingInformation": ["string"],
  "recommendedPhotos": ["string"],
  "detectedFlaws": ["string"],
  "policyAlerts": ["string"]
}`;

export function buildAnalyzePrompt(
  input: AnalyzePromptInput,
): ChatPrompt {
  return {
    system: ANALYZE_SYSTEM,
    user: buildAnalyzeUser(input),
  };
}

/**
 * Convenience for tests: returns the same JSON shape the
 * prompt requests, as a TypeScript object. Useful for fakes
 * and for the benchmark harness.
 */
export type AnalyzePromptOutput = AnalyzeResult;
