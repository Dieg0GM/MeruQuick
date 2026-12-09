import type { ListingResult } from "@/schemas/ai-generation";

import type { ChatPrompt } from "./types";

/**
 * Translation prompt. Translates an existing listing to a
 * target language without changing the meaning, structure or
 * the marketplace profile identifier.
 *
 * Used by `app/api/ai/translate/route.ts` in H3.3 and
 * later. Rate-limited per (user, listing) in Phase 5.
 */
export interface TranslatePromptInput {
  listing: ListingResult;
  targetLanguage: string;
  /**
   * BCP-47 / ISO-639-1 name (or short code) for the target
   * language. Examples: "en", "es", "zh-CN", "ko", "pt",
   * "vi". The model is asked to respect this label.
   */
  targetLanguageName: string;
}

const TRANSLATE_SYSTEM = `あなたは出品文の翻訳者です。与えられたリスティングの title / description / keywords を、` +
  `**意味・長さ・トーンを保ちつつ** 指定された言語へ翻訳してください。

# 厳守ルール
1. 原文にない情報を付け足さない。` +
  `2. マーケットプレイス識別子 (\`marketplaceProfile\`) は変更しない。` +
  `3. style と language フィールドは、language のみ指定言語に更新する。style は原文の値をそのまま返す。` +
  `4. JSON以外のテキストを出力しない。`;

function targetLanguageLabel(code: string): string {
  const known: Record<string, string> = {
    ja: "日本語",
    en: "English",
    "zh-CN": "中文（简体）",
    "zh-TW": "中文（繁體）",
    ko: "한국어",
    es: "Español",
    pt: "Português",
    vi: "Tiếng Việt",
  };
  return known[code] ?? code;
}

function buildTranslateUser(input: TranslatePromptInput): string {
  const listingJson = JSON.stringify(input.listing, null, 2);
  return [
    `# 翻訳先言語`,
    `- code: ${input.targetLanguage}`,
    `- name: ${input.targetLanguageName}`,
    "",
    "# 原文のリスティング (title / description / keywords を翻訳する)",
    "```json",
    listingJson,
    "```",
    "",
    "# 出力JSONスキーマ",
    "```json",
    TRANSLATE_OUTPUT_JSON_HINT,
    "```",
    "",
    "JSONのみを出力してください。",
  ].join("\n");
}

const TRANSLATE_OUTPUT_JSON_HINT = `{
  "title": "string (翻訳後のタイトル)",
  "description": "string (翻訳後の説明。末尾のAI免責は翻訳する。)",
  "keywords": ["string (翻訳後のキーワード)"],
  "style": "standard|professional|friendly (原文のまま)",
  "language": "<target language code here>",
  "marketplaceProfile": "string (原文のまま)"
}`;

export function buildTranslatePrompt(
  input: TranslatePromptInput,
): ChatPrompt {
  const targetLanguageName =
    input.targetLanguageName || targetLanguageLabel(input.targetLanguage);
  return {
    system: TRANSLATE_SYSTEM,
    user: buildTranslateUser({ ...input, targetLanguageName }),
  };
}

export type TranslatePromptOutput = ListingResult;

/**
 * Returns the human-readable name for a target language
 * code, or the code itself if unknown.
 */
export function languageName(code: string): string {
  return targetLanguageLabel(code);
}
