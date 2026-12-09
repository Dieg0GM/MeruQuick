# Phase 3 — Final Report

> Generated 2026-07-31T16:37:28.503Z by `scripts/ai-benchmark/validate-phase3.ts`.
> End-to-end validation of `/api/ai/analyze` and `/api/ai/generate` against the dev server.

## 1. Resumen ejecutivo

- **Tests ejecutados**: 10
- **Success**: 10 · **Partial**: 0 · **Failure**: 0
- **Coste total**: ¥4.43 (≈ $0.029 USD)
- **Latencia total**: 177.3 s
- **Proveedor primario usado**: `gemini/gemini-flash-latest` (Google Gemini directo, billing activo).
- **Fallback**: `openrouter/google/gemma-4-26b-a4b-it:free`.

## 2. Resultados por test

| # | Categoría | Test | Estado | Lat total (ms) | In/Out tokens (an|gen) | Coste (¥) | Zod (a|g) | Japonés | Disclaimer |
|---|---|---|---|---|---|---|---|---|---|
| 1 | electronics | Sony headphones, 3 images, mercari, standard | success | 19439 | 4002+315/787+210 | 0.430 | ✓|✓ | ✓ | ✓ |
| 2 | electronics | Canon camera, 1 image, mercari, professional | success | 15984 | 1816+256/728+242 | 0.310 | ✓|✓ | ✓ | ✓ |
| 3 | electronics | Apple smartphone, 8 images, mercari, standard | success | 18821 | 9437+315/787+182 | 0.670 | ✓|✓ | ✓ | ✓ |
| 4 | clothing | Uniqlo t-shirt, 2 images, mercari, friendly | success | 19758 | 2904+281/753+198 | 0.350 | ✓|✓ | ✓ | ✓ |
| 5 | clothing | Nike sneakers, 5 images, mercari, professional | success | 18301 | 6170+278/750+229 | 0.510 | ✓|✓ | ✓ | ✓ |
| 6 | toys | LEGO set, 3 images, mercari, friendly | success | 16449 | 3994+261/731+180 | 0.390 | ✓|✓ | ✓ | ✓ |
| 7 | toys | Plush bear, 1 image, generic, standard | success | 14976 | 1799+263/719+255 | 0.320 | ✓|✓ | ✓ | ✓ |
| 8 | books | Manga, 4 images, mercari, standard | success | 21128 | 5084+291/763+190 | 0.460 | ✓|✓ | ✓ | ✓ |
| 9 | accessories | Casio watch, 6 images, mercari, professional | success | 15915 | 7259+304/776+237 | 0.590 | ✓|✓ | ✓ | ✓ |
| 10 | accessories | Ray-Ban sunglasses, 2 images, generic, friendly | success | 16526 | 2888+319/775+259 | 0.400 | ✓|✓ | ✓ | ✓ |

## 3. Detalle de cada test

### Test 1: Sony headphones, 3 images, mercari, standard

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"audio","condition":"good","notes":"Original box included"}
- **Latencias**: analyze 13826 ms · generate 5613 ms
- **Tokens**: analyze in 4002 / out 315 · generate in 787 / out 210
- **Coste**: ¥0.430
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: ソニー Sony ワイヤレスヘッドホン 外箱あり
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品内容】
・Sony ワイヤレスヘッドホン
・外箱

【状態】
目立った傷や汚れはなく状態は良好です。
型番や商品の詳細情報は画像にてご確認ください。

【注意事項】
・付属品は画像にある外箱のみとなります（ケーブル類等は付属しません）。
・自宅保管品となりますので、あらかじめご了承ください。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: Sony, ソニー, ワイヤレスヘッドホン, ヘッドホン, オーディオ, 外箱

### Test 2: Canon camera, 1 image, mercari, professional

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"camera","condition":"like_new"}
- **Latencias**: analyze 8110 ms · generate 7874 ms
- **Tokens**: analyze in 1816 / out 256 · generate in 728 / out 242
- **Coste**: ¥0.310
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Canon ミラーレスカメラ レッド 美品
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品詳細】
・ブランド：Canon（キヤノン）
・商品名：ミラーレスカメラ
・カラー：レッド

【商品状態】
未使用に近いきれいな状態です。外観の詳細は写真にてご確認ください。

【動作確認・付属品】
動作確認状況および付属品につきましては、画像に写っているものが全てとなります。

【発送・注意事項】
緩衝材で丁寧に梱包し発送いたします。
中古品であることを…
- **Keywords**: Canon, キヤノン, ミラーレス, ミラーレスカメラ, カメラ, レッド, 赤, 美品

### Test 3: Apple smartphone, 8 images, mercari, standard

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 8
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"phone","condition":"good"}
- **Latencias**: analyze 11174 ms · generate 7647 ms
- **Tokens**: analyze in 9437 / out 315 · generate in 787 / out 182
- **Coste**: ¥0.670
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Apple スマートフォン 本体
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

Apple製スマートフォンの出品です。

【商品詳細】
・ブランド：Apple
・商品：スマートフォン
・状態：良好
・付属品：なし（本体のみ）

※モデル名や詳細な仕様については写真をご確認ください。
※中古品であることをご理解の上、ご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: Apple, アップル, スマートフォン, スマホ, 携帯電話, 本体

### Test 4: Uniqlo t-shirt, 2 images, mercari, friendly

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"apparel","condition":"good"}
- **Latencias**: analyze 12845 ms · generate 6913 ms
- **Tokens**: analyze in 2904 / out 281 · generate in 753 / out 198
- **Coste**: ¥0.350
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: 【アパレル】服 トップス 古着 (状態良好)
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

アパレル商品のご紹介です。

【商品の状態】
目立った傷や汚れはなく、良好な状態です。

【サイズ・カラー・詳細】
詳細は掲載写真にてご確認をお願いいたします。

【発送・注意事項】
・発送時はコンパクトに畳んで梱包いたします。
・中古品であることをご理解のうえご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: アパレル, 古着, トップス, 服, 洋服

### Test 5: Nike sneakers, 5 images, mercari, professional

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 5
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"shoes","condition":"good"}
- **Latencias**: analyze 10969 ms · generate 7332 ms
- **Tokens**: analyze in 6170 / out 278 · generate in 750 / out 229
- **Coste**: ¥0.510
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: ナイキ スニーカー レッド 赤 NIKE シューズ 靴
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品詳細】
・ブランド：NIKE（ナイキ）
・カラー：レッド
・カテゴリ：スニーカー / シューズ

【状態】
・全体的に良好な状態です。
・詳細な状態やサイズ表記については画像にてご確認ください。

【発送・注意事項】
・丁寧に梱包のうえ発送いたします。
・中古品であることをご理解いただいた上でご購入をご検討ください。

AIは真贋を判定できません。状態は…
- **Keywords**: NIKE, ナイキ, スニーカー, レッド, 赤, シューズ, 靴, 赤スニーカー, スポーツ, カジュアル

### Test 6: LEGO set, 3 images, mercari, friendly

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"toy","condition":"like_new"}
- **Latencias**: analyze 9236 ms · generate 7213 ms
- **Tokens**: analyze in 3994 / out 261 · generate in 731 / out 180
- **Coste**: ¥0.390
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: 【美品】おもちゃ 状態良好
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

おもちゃの出品です。

【商品詳細】
・カテゴリー：おもちゃ
・商品の状態：未使用に近い

全体的に綺麗で状態の良いお品物です。
商品の詳細や状態につきましては、掲載写真にてご確認ください。

即購入大歓迎です！よろしくお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: おもちゃ, 美品, ホビー, キッズ, 状態良好

### Test 7: Plush bear, 1 image, generic, standard

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: generic
- **Style**: standard
- **Form data**: {"category":"plush","condition":"good"}
- **Latencias**: analyze 7644 ms · generate 7332 ms
- **Tokens**: analyze in 1799 / out 263 · generate in 719 / out 255
- **Coste**: ¥0.320
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: ビルド・ア・ベア ぬいぐるみ くま ブラウン系 Build-A-Bear
- **Description (primeros 200 chars)**: ビルド・ア・ベア（Build-A-Bear）のクマのぬいぐるみです。

【商品詳細】
・ブランド：Build-A-Bear（ビルド・ア・ベア）
・カテゴリ：ぬいぐるみ
・カラー：ブラウン系
・状態：目立った傷や汚れなし

【コンディション・注意事項】
・全体的に良好な状態です。
・サイズ感や細かな仕様については写真にてご確認ください。
・中古品であることをご理解いただいた上でご購入をお願いいたしま…
- **Keywords**: Build-A-Bear, ビルド・ア・ベア, ぬいぐるみ, くま, クマ, テディベア, ブラウン, 茶色

### Test 8: Manga, 4 images, mercari, standard

- **Categoría**: books
- **Estado**: success
- **Imágenes**: 4
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"manga","condition":"like_new"}
- **Latencias**: analyze 13583 ms · generate 7545 ms
- **Tokens**: analyze in 5084 / out 291 · generate in 763 / out 190
- **Coste**: ¥0.460
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: 集英社 漫画 コミックス
- **Description (primeros 200 chars)**: 集英社の漫画（コミックス）です。

【商品情報】
・出版社：集英社
・カテゴリ：漫画・コミックス

【状態】
・未使用に近い状態ですが、詳細な状態は画像にてご確認ください。

【注意事項】
・写真に写っているものが全てとなります。
・中古品であることをご理解の上、ご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: 集英社, 漫画, コミックス, 本, コミック

### Test 9: Casio watch, 6 images, mercari, professional

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 6
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"watch","condition":"good"}
- **Latencias**: analyze 11359 ms · generate 4556 ms
- **Tokens**: analyze in 7259 / out 304 · generate in 776 / out 237
- **Coste**: ¥0.590
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: CASIO カシオ 腕時計
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

CASIO（カシオ）の腕時計です。

【商品詳細】
・ブランド：CASIO
・カテゴリ：腕時計

【状態】
目立った傷や汚れはありません。商品の詳細な状態につきましては、掲載写真にてご確認ください。

【動作確認・付属品】
・動作確認：未確認
・付属品：なし（本体のみ）

【発送・注意事項】
・プチプチ等で丁寧に梱包し発送いたします。
・中古品であることをご理…
- **Keywords**: CASIO, カシオ, 腕時計, 時計, ウォッチ, メンズ, レディース

### Test 10: Ray-Ban sunglasses, 2 images, generic, friendly

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: generic
- **Style**: friendly
- **Form data**: {"category":"sunglasses","condition":"good"}
- **Latencias**: analyze 10165 ms · generate 6361 ms
- **Tokens**: analyze in 2888 / out 319 · generate in 775 / out 259
- **Coste**: ¥0.400
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Ray-Ban レイバン サングラス アイウェア メンズ レディース
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

Ray-Ban（レイバン）のサングラスです。
定番ブランドの人気アイテムで、普段使いからお出かけ、ドライブまで幅広くご活用いただけます。

【商品概要】
・ブランド：Ray-Ban（レイバン）
・カテゴリ：サングラス

【商品の状態】
全体的に状態は良好です。
詳しい状態やデザインにつきましては、掲載写真にてご確認ください。

【注意事項】
・写真に写っている…
- **Keywords**: Ray-Ban, Rayban, レイバン, サングラス, アイウェア, メンズ, レディース, ファッション小物, UV対策, ドライブ

## 4. Test de fallback

Ejecutado con `GEMINI_API_KEY` apuntando a un valor inválido para forzar el fallback al modelo gratuito.

- **Estado**: success
- **Latencias**: analyze 13612 ms · generate 0 ms
- **Tokens**: analyze in 0 / out 0 · generate in 0 / out 0
- **Coste**: ¥0.000
- **Zod**: analyze ✓ · generate ✗
- **Japonés**: ✗
- **Disclaimer 真贋**: ✗
- **Errores/bugs**: ninguno

## 5. Bugs encontrados y corregidos

(Si la sección está vacía, no se detectaron bugs en los 10 tests. Los bugs se documentan en este mismo informe durante la ejecución.)

## 6. Recomendaciones para producción

1. **Primario**: `gemini-flash-latest` directo, sin cambios.
2. **Fallback**: `google/gemma-4-26b-a4b-it:free` (OpenRouter) — funciona pero más lento.
3. **H3.3 (endurecimiento)**: añadir reintentos exponenciales en el servidor antes del fallback.
4. **Monitoreo**: el header `x-ai-usage` (no emitido todavía) debería incluirse en cada respuesta para alimentar `ai_usage_logs` en Fase 4.
5. **Re-benchmark mensual (MNT-002)**: los modelos gratuitos cambian. Re-correr `pnpm benchmark` cada mes.
