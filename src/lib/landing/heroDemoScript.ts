export const HERO_DEMO_PHOTO_SRC = "/products/iphone.webp";
export const HERO_DEMO_PHOTO_ALT = "iPhone 15 Pro";

export const HERO_DEMO_PRODUCT = {
  title: "Apple iPhone 15 Pro 128GB SIMフリー【美品】",
  description:
    "目立つ傷や汚れのない美品です。動作確認済み、SIMフリー。バッテリー最大容量は90%以上を維持しています。",
  category: "スマートフォン本体",
  condition: "目立った傷や汚れなし",
  price: "¥98,800",
  detections: ["Apple", "iPhone 15 Pro", "128GB"],
} as const;

export const HERO_DEMO_STAGES = [
  { id: "photo-enter", duration: 1000, desktopDuration: 600, label: "写真を読み込み中" },
  { id: "analysis-start", duration: 900, desktopDuration: 500, label: "AI画像分析を開始" },
  { id: "scanning", duration: 1800, desktopDuration: 1400, label: "商品をスキャン中" },
  { id: "detected", duration: 900, desktopDuration: 500, label: "商品情報を検出" },
  { id: "title", duration: 1200, desktopDuration: 800, label: "タイトルを生成" },
  { id: "description", duration: 1400, desktopDuration: 1100, label: "説明文を生成" },
  { id: "category", duration: 650, desktopDuration: 450, label: "カテゴリーを設定" },
  { id: "condition", duration: 650, desktopDuration: 450, label: "商品の状態を設定" },
  { id: "price", duration: 700, desktopDuration: 550, label: "価格を提案" },
  { id: "optimizing", duration: 1400, desktopDuration: 1200, label: "出品内容を最適化" },
  { id: "ready", duration: 900, desktopDuration: 600, label: "出品準備完了" },
  { id: "hold", duration: 3200, desktopDuration: 2800, label: "公開できる状態です" },
  { id: "reset", duration: 600, desktopDuration: 650, label: "デモを再開" },
] as const;

export type HeroDemoStageId = (typeof HERO_DEMO_STAGES)[number]["id"];

// Compatibility data for the existing focused component test. The live demo
// uses HERO_DEMO_STAGES; this compact mapping remains local and network-free.
export const HERO_DEMO_SEQUENCE = [
  { id: "legacy-photo", kind: "photo", label: "写真をアップロード" },
  { id: "legacy-analysis", kind: "analyzing", label: "AIが解析中…" },
  { id: "legacy-brand", kind: "brand", label: "ブランド検出" },
  { id: "legacy-model", kind: "model", label: "モデル検出" },
  { id: "legacy-condition", kind: "condition", label: "状態検出" },
  { id: "legacy-title", kind: "title", label: "タイトル生成" },
  { id: "legacy-description", kind: "description", label: "説明文生成" },
  { id: "legacy-ready", kind: "ready", label: "出品準備完了" },
] as const;

export type HeroDemoLegacyStep = (typeof HERO_DEMO_SEQUENCE)[number];

export const HERO_DEMO_READY_INDEX = HERO_DEMO_STAGES.findIndex(
  (stage) => stage.id === "ready",
);

export const HERO_DEMO_TOTAL_DURATION = HERO_DEMO_STAGES.reduce(
  (total, stage) => total + stage.duration,
  0,
);

export const HERO_DEMO_DESKTOP_TOTAL_DURATION = HERO_DEMO_STAGES.reduce(
  (total, stage) => total + stage.desktopDuration,
  0,
);

export const HERO_DEMO_DESKTOP_PROGRESS_DURATION = HERO_DEMO_STAGES
  .slice(0, HERO_DEMO_READY_INDEX + 1)
  .reduce((total, stage) => total + stage.desktopDuration, 0);

export const HERO_DEMO_MOBILE_PROGRESS_DURATION = HERO_DEMO_STAGES
  .slice(0, HERO_DEMO_READY_INDEX + 1)
  .reduce((total, stage) => total + stage.duration, 0);
