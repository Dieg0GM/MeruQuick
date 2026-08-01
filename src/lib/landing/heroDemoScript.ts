/**
 * Hero demo script (H3.5-B).
 *
 * Hard-coded data for the 8-step animated demo that lives in the
 * dark hero. The demo is purely decorative: it does NOT call any
 * AI provider, does NOT touch the network, and does NOT read user
 * state. The only consumer is `HeroDemo.tsx`, which renders each
 * step in a fixed order and loops back to step 1 after step 8.
 *
 * The script intentionally uses copy and product data that mirrors
 * what the real generator would produce for an iPhone photo, so
 * the demo feels like a real flow without pretending to be one.
 *
 * If real product data is added to the hero later (e.g. the user
 * can drag a thumbnail in to preview the demo on their own item),
 * this file is the only place to update.
 */

export type HeroDemoStepKind =
  | "photo"
  | "analyzing"
  | "brand"
  | "model"
  | "condition"
  | "title"
  | "description"
  | "ready";

export interface HeroDemoStep {
  /** Stable id, used as the React key. */
  id: string;
  /** Kind of step; controls which sub-view HeroDemoStep renders. */
  kind: HeroDemoStepKind;
  /** Short Japanese label shown above the step content. */
  label: string;
  /** Optional secondary line under the label. */
  hint?: string;
  /** Detected brand (kind = "brand"). */
  brand?: string;
  /** Detected model (kind = "model"). */
  model?: string;
  /** Detected condition (kind = "condition"). */
  condition?: string;
  /** Generated title (kind = "title"). */
  title?: string;
  /** Generated description (kind = "description"). */
  description?: string;
}

export const HERO_DEMO_PHOTO_SRC = "/products/iphone.webp";
export const HERO_DEMO_PHOTO_ALT = "iPhone";

/**
 * 8-step demo loop. Order matters: it is the exact sequence the
 * panel cycles through. The copy is Japanese for the Japanese UI
 * and English for the English UI; both come from the i18n
 * messages, not from this file.
 */
export const HERO_DEMO_SEQUENCE: readonly HeroDemoStep[] = [
  {
    id: "step-1-photo",
    kind: "photo",
    label: "写真をアップロード",
    hint: "iPhone 15 Pro",
  },
  {
    id: "step-2-analyzing",
    kind: "analyzing",
    label: "AIが解析中…",
    hint: "ブランド・モデル・状態を読み取り中",
  },
  {
    id: "step-3-brand",
    kind: "brand",
    label: "ブランド検出",
    brand: "Apple",
  },
  {
    id: "step-4-model",
    kind: "model",
    label: "モデル検出",
    model: "iPhone 15 Pro",
  },
  {
    id: "step-5-condition",
    kind: "condition",
    label: "状態検出",
    condition: "良好",
  },
  {
    id: "step-6-title",
    kind: "title",
    label: "タイトル生成",
    title:
      "Apple iPhone 15 Pro 128GB SIMフリー ホワイト【美品】",
  },
  {
    id: "step-7-description",
    kind: "description",
    label: "説明文生成",
    description:
      "Apple iPhone 15 Pro 128GB ホワイトの出品です。動作良好でSIMフリー。目立つ傷や汚れはなく、バッテリー最大容量も90%以上を維持しています。",
  },
  {
    id: "step-8-ready",
    kind: "ready",
    label: "出品準備完了",
    hint: "コピーして投稿できます",
  },
] as const;
