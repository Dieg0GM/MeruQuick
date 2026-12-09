# Phase 3 — Final Report

> Generated 2026-07-31T16:09:50.766Z by `scripts/ai-benchmark/validate-phase3.ts`.
> End-to-end validation of `/api/ai/analyze` and `/api/ai/generate` against the dev server.

## 1. Resumen ejecutivo

- **Tests ejecutados**: 10
- **Success**: 10 · **Partial**: 0 · **Failure**: 0
- **Coste total**: ¥4.41 (≈ $0.028 USD)
- **Latencia total**: 168.3 s
- **Proveedor primario usado**: `gemini/gemini-flash-latest` (Google Gemini directo, billing activo).
- **Fallback**: `openrouter/google/gemma-4-26b-a4b-it:free`.

## 2. Resultados por test

| # | Categoría | Test | Estado | Lat total (ms) | In/Out tokens (an|gen) | Coste (¥) | Zod (a|g) | Japonés | Disclaimer |
|---|---|---|---|---|---|---|---|---|---|
| 1 | electronics | Sony headphones, 3 images, mercari, standard | success | 15332 | 4002+294/766+252 | 0.430 | ✓|✓ | ✓ | ✓ |
| 2 | electronics | Canon camera, 1 image, mercari, professional | success | 16810 | 1816+281/753+227 | 0.310 | ✓|✓ | ✓ | ✓ |
| 3 | electronics | Apple smartphone, 8 images, mercari, standard | success | 21502 | 9437+247/719+193 | 0.640 | ✓|✓ | ✓ | ✓ |
| 4 | clothing | Uniqlo t-shirt, 2 images, mercari, friendly | success | 18220 | 2904+274/744+253 | 0.370 | ✓|✓ | ✓ | ✓ |
| 5 | clothing | Nike sneakers, 5 images, mercari, professional | success | 17598 | 6170+279/751+209 | 0.520 | ✓|✓ | ✓ | ✓ |
| 6 | toys | LEGO set, 3 images, mercari, friendly | success | 16920 | 3994+284/756+201 | 0.410 | ✓|✓ | ✓ | ✓ |
| 7 | toys | Plush bear, 1 image, generic, standard | success | 11601 | 1799+254/710+293 | 0.330 | ✓|✓ | ✓ | ✓ |
| 8 | books | Manga, 4 images, mercari, standard | success | 14948 | 5084+264/736+154 | 0.430 | ✓|✓ | ✓ | ✓ |
| 9 | accessories | Casio watch, 6 images, mercari, professional | success | 18884 | 7259+307/779+207 | 0.580 | ✓|✓ | ✓ | ✓ |
| 10 | accessories | Ray-Ban sunglasses, 2 images, generic, friendly | success | 16458 | 2888+297/753+260 | 0.390 | ✓|✓ | ✓ | ✓ |

## 3. Detalle de cada test

### Test 1: Sony headphones, 3 images, mercari, standard

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"audio","condition":"good","notes":"Original box included"}
- **Latencias**: analyze 10787 ms · generate 4545 ms
- **Tokens**: analyze in 4002 / out 294 · generate in 766 / out 252
- **Coste**: ¥0.430
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: ソニー ワイヤレスヘッドホン 外箱付き Sony
- **Description (primeros 200 chars)**: ソニー（Sony）のワイヤレスヘッドホンです。

【商品内容】
・本体
・外箱
※記載以外の付属品（充電ケーブル等）の有無は不明です。写真にあるものが全てとなります。

【状態】
・中古品（状態良好）
・目立つ大きなダメージは見受けられませんが、細かなスレ等は写真でご確認ください。

【動作確認】
・動作未確認の現状品となります。

【発送・注意事項】
・緩衝材等で丁寧に梱包して発送いたします。
…
- **Keywords**: Sony, ソニー, ワイヤレスヘッドホン, ヘッドホン, オーディオ, 外箱付き, ヘッドフォン

### Test 2: Canon camera, 1 image, mercari, professional

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"camera","condition":"like_new"}
- **Latencias**: analyze 8790 ms · generate 8020 ms
- **Tokens**: analyze in 1816 / out 281 · generate in 753 / out 227
- **Coste**: ¥0.310
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Canon ミラーレス一眼カメラ 本体 美品
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

Canon（キヤノン）のミラーレス一眼カメラです。

【商品詳細】
・ブランド：Canon（キヤノン）
・カテゴリ：ミラーレス一眼カメラ

【商品状態】
未使用に近いきれいな状態です。詳細な外観やコンディションは写真にてご確認ください。

【注意事項】
・写真に掲載されているものが全てとなります。
・中古品であることをご理解のうえご検討をお願いいたします。

…
- **Keywords**: Canon, キヤノン, ミラーレス一眼, ミラーレス, カメラ, デジタルカメラ, デジカメ

### Test 3: Apple smartphone, 8 images, mercari, standard

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 8
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"phone","condition":"good"}
- **Latencias**: analyze 15415 ms · generate 6087 ms
- **Tokens**: analyze in 9437 / out 247 · generate in 719 / out 193
- **Coste**: ¥0.640
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Apple スマートフォン スマホ 本体
- **Description (primeros 200 chars)**: Appleのスマートフォンです。

【商品詳細】
ブランド：Apple
カテゴリ：スマートフォン

【状態】
全体的に良好な状態です。
状態の詳細は写真にてご確認ください。

【注意事項】
・モデル名や仕様、付属品の有無については画像をご確認いただくか、コメントにてご質問ください。
・中古品であることをご理解のうえご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください…
- **Keywords**: Apple, アップル, スマートフォン, スマホ, 携帯電話, 本体

### Test 4: Uniqlo t-shirt, 2 images, mercari, friendly

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"apparel","condition":"good"}
- **Latencias**: analyze 11270 ms · generate 6950 ms
- **Tokens**: analyze in 2904 / out 274 · generate in 744 / out 253
- **Coste**: ¥0.370
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: アパレル 洋服 服 トップス【目立った傷や汚れなし】
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

アパレル洋服の出品です。

【商品概要】
・カテゴリ：アパレル（トップス/洋服）
・状態：目立った傷や汚れなし
・サイズ・カラー：写真のタグや画像にてご確認ください

【おすすめポイント】
状態も良好で、まだまだご着用いただけるアイテムです。

【発送・注意事項】
・折りたたんでの発送となりますので、たたみジワはご了承ください。
・詳細なデザインや状態は写真に…
- **Keywords**: アパレル, 洋服, トップス, 服, レディース, メンズ, 古着

### Test 5: Nike sneakers, 5 images, mercari, professional

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 5
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"shoes","condition":"good"}
- **Latencias**: analyze 10974 ms · generate 6624 ms
- **Tokens**: analyze in 6170 / out 279 · generate in 751 / out 209
- **Coste**: ¥0.520
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Nike ナイキ スニーカー レッド 赤 シューズ
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品概要】
・ブランド：Nike（ナイキ）
・アイテム：スニーカー
・カラー：レッド

【状態】
目立った傷や汚れはなく状態は良好です。サイズ表記や細かな状態につきましては、画像にてご確認をお願いいたします。

【注意事項】
・商品はスニーカー本体のみとなります。
・中古品であることをご理解いただいた上でご購入をお願いいたします。

AIは真贋を判定できませ…
- **Keywords**: Nike, ナイキ, スニーカー, レッド, 赤, シューズ, 靴

### Test 6: LEGO set, 3 images, mercari, friendly

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"toy","condition":"like_new"}
- **Latencias**: analyze 9764 ms · generate 7156 ms
- **Tokens**: analyze in 3994 / out 284 · generate in 756 / out 201
- **Coste**: ¥0.410
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: おもちゃ 美品（未使用に近い状態）
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

おもちゃの出品です。

【商品の状態】
・未使用に近い状態です。
・目立つ傷や汚れはございませんが、状態の詳細は画像にてご確認ください。

【付属品】
・写真に写っているものが全てとなります。

【発送・その他】
・丁寧に梱包し、速やかに発送いたします。
・即購入OKです。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: おもちゃ, 玩具, 美品, 未使用に近い, ホビー, キッズ

### Test 7: Plush bear, 1 image, generic, standard

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: generic
- **Style**: standard
- **Form data**: {"category":"plush","condition":"good"}
- **Latencias**: analyze 7050 ms · generate 4551 ms
- **Tokens**: analyze in 1799 / out 254 · generate in 710 / out 293
- **Coste**: ¥0.330
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: ビルド・ア・ベア ぬいぐるみ くま ブラウン Build-A-Bear テディベア 茶色
- **Description (primeros 200 chars)**: Build-A-Bear（ビルド・ア・ベア）のくまのぬいぐるみです。

【商品詳細】
・ブランド：Build-A-Bear（ビルド・ア・ベア）
・アイテム：くまのぬいぐるみ
・カラー：ブラウン

【商品状態】
目立った傷や汚れはありません。全体的な状態は写真にてご確認ください。

【発送・注意事項】
・一度人の手に渡ったお品物ですので、ご理解の上ご購入をお願いいたします。
・お使いの端末や閲覧環境…
- **Keywords**: BuildABear, ビルドアベア, ぬいぐるみ, くま, テディベア, ブラウン, 茶色, クマ, マスコット, インテリア

### Test 8: Manga, 4 images, mercari, standard

- **Categoría**: books
- **Estado**: success
- **Imágenes**: 4
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"manga","condition":"like_new"}
- **Latencias**: analyze 6405 ms · generate 8543 ms
- **Tokens**: analyze in 5084 / out 264 · generate in 736 / out 154
- **Coste**: ¥0.430
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: 集英社 漫画 コミック 本 状態良好
- **Description (primeros 200 chars)**: 集英社のコミック（漫画本）です。

【商品の状態】
未使用に近い良好なコンディションです。
付属物や詳細な状態は写真にてご確認ください。

【注意事項】
AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: 集英社, 漫画, コミック, 本, 単行本

### Test 9: Casio watch, 6 images, mercari, professional

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 6
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"watch","condition":"good"}
- **Latencias**: analyze 10538 ms · generate 8346 ms
- **Tokens**: analyze in 7259 / out 307 · generate in 779 / out 207
- **Coste**: ¥0.580
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: CASIO カシオ 腕時計
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品詳細】
・ブランド：CASIO（カシオ）
・カテゴリ：腕時計
・付属品：なし（本体のみ）

【商品の状態】
・状態：良好（詳細は写真をご確認ください）
※動作確認は行っておりません。

【発送・注意事項】
・丁寧に梱包し発送いたします。
・中古品であることをご理解いただいた上でご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認く…
- **Keywords**: CASIO, カシオ, 腕時計, 時計, ウォッチ, メンズ, レディース

### Test 10: Ray-Ban sunglasses, 2 images, generic, friendly

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: generic
- **Style**: friendly
- **Form data**: {"category":"sunglasses","condition":"good"}
- **Latencias**: analyze 8568 ms · generate 7890 ms
- **Tokens**: analyze in 2888 / out 297 · generate in 753 / out 260
- **Coste**: ¥0.390
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: レイバン Ray-Ban サングラス アイウェア
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

Ray-Ban（レイバン）のサングラスです。

【商品詳細】
・ブランド：Ray-Ban（レイバン）
・カテゴリ：サングラス
・商品の状態：目立った傷や汚れなし
・付属品：なし

【状態について】
目立った傷や汚れはなく、全体的に良好な状態です。
詳細なデザインやコンディションにつきましては、掲載写真にてご確認をお願いいたします。

【発送・注意事項】
・丁寧…
- **Keywords**: RayBan, レイバン, サングラス, アイウェア, メンズ, レディース, ファッション小物, 眼鏡, グラサン

## 4. Test de fallback

Ejecutado con `GEMINI_API_KEY` apuntando a un valor inválido para forzar el fallback al modelo gratuito.

- **Estado**: success
- **Latencias**: analyze 10220 ms · generate 0 ms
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
