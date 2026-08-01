# Phase 3 — Final Report

> Generated 2026-07-31T16:58:24.681Z by `scripts/ai-benchmark/validate-phase3.ts`.
> End-to-end validation of `/api/ai/analyze` and `/api/ai/generate` against the dev server.

## 1. Resumen ejecutivo

- **Tests ejecutados**: 10
- **Success**: 10 · **Partial**: 0 · **Failure**: 0
- **Coste total**: ¥4.28 (≈ $0.028 USD)
- **Latencia total**: 192.4 s
- **Proveedor primario usado**: `gemini/gemini-flash-latest` (Google Gemini directo, billing activo).
- **Fallback**: `openrouter/google/gemma-4-26b-a4b-it:free`.

## 2. Resultados por test

| # | Categoría | Test | Estado | Lat total (ms) | In/Out tokens (an|gen) | Coste (¥) | Zod (a|g) | Japonés | Disclaimer |
|---|---|---|---|---|---|---|---|---|---|
| 1 | electronics | Sony headphones, 3 images, mercari, standard | success | 14295 | 4002+302/774+225 | 0.420 | ✓|✓ | ✓ | ✓ |
| 2 | electronics | Canon camera, 1 image, mercari, professional | success | 17007 | 1816+296/768+227 | 0.320 | ✓|✓ | ✓ | ✓ |
| 3 | electronics | Apple smartphone, 8 images, mercari, standard | success | 23817 | 9437+282/754+194 | 0.660 | ✓|✓ | ✓ | ✓ |
| 4 | clothing | Uniqlo t-shirt, 2 images, mercari, friendly | success | 17792 | 2904+285/757+216 | 0.370 | ✓|✓ | ✓ | ✓ |
| 5 | clothing | Nike sneakers, 5 images, mercari, professional | success | 17700 | 6170+285/757+211 | 0.520 | ✓|✓ | ✓ | ✓ |
| 6 | toys | LEGO set, 3 images, mercari, friendly | success | 19556 | 3994+276/746+177 | 0.390 | ✓|✓ | ✓ | ✓ |
| 7 | toys | Plush bear, 1 image, generic, standard | success | 22989 | 1799+272/796+201 | 0.190 | ✓|✓ | ✓ | ✓ |
| 8 | books | Manga, 4 images, mercari, standard | success | 18893 | 5084+292/764+186 | 0.460 | ✓|✓ | ✓ | ✓ |
| 9 | accessories | Casio watch, 6 images, mercari, professional | success | 21558 | 7259+307/779+207 | 0.580 | ✓|✓ | ✓ | ✓ |
| 10 | accessories | Ray-Ban sunglasses, 2 images, generic, friendly | success | 18833 | 2888+298/754+227 | 0.370 | ✓|✓ | ✓ | ✓ |

## 3. Detalle de cada test

### Test 1: Sony headphones, 3 images, mercari, standard

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"audio","condition":"good","notes":"Original box included"}
- **Latencias**: analyze 9966 ms · generate 4329 ms
- **Tokens**: analyze in 4002 / out 302 · generate in 774 / out 225
- **Coste**: ¥0.420
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: ソニー SONY ワイヤレスヘッドホン 外箱付き
- **Description (primeros 200 chars)**: ソニー（SONY）のワイヤレスヘッドホンです。

【商品内容】
・本体
・外箱

【状態】
・目立った傷や汚れなし
※型番や詳細な動作状況、商品の状態は画像にてご確認ください。

【発送・その他】
・プチプチ等で丁寧に梱包し発送いたします。
・中古品につき、ご理解のある方のみご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: SONY, ソニー, ワイヤレスヘッドホン, ヘッドホン, オーディオ, 外箱付き, ワイヤレス

### Test 2: Canon camera, 1 image, mercari, professional

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"camera","condition":"like_new"}
- **Latencias**: analyze 12162 ms · generate 4845 ms
- **Tokens**: analyze in 1816 / out 296 · generate in 768 / out 227
- **Coste**: ¥0.320
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Canon キヤノン ミラーレスカメラ
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

Canon（キヤノン）のミラーレスカメラです。

【商品詳細】
・ブランド：Canon
・カテゴリ：カメラ（ミラーレス）

【状態】
・外観は目立つ大きな傷はなく良好な状態です。
・動作確認は行なっておりません。
・型番や付属品の有無については写真にてご確認ください。

【発送・注意事項】
・丁寧に梱包して発送いたします。
・写真に写っているものが全てとなりま…
- **Keywords**: Canon, キヤノン, ミラーレス, カメラ, ミラーレス一眼, デジタルカメラ

### Test 3: Apple smartphone, 8 images, mercari, standard

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 8
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"phone","condition":"good"}
- **Latencias**: analyze 17794 ms · generate 6023 ms
- **Tokens**: analyze in 9437 / out 282 · generate in 754 / out 194
- **Coste**: ¥0.660
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Apple スマートフォン 本体 スマホ 中古
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

Apple製のスマートフォン本体です。

【商品の状態】
目立った傷や汚れはなく、状態は良好です。

【商品詳細】
・ブランド：Apple
・カテゴリ：スマートフォン
※モデル名やストレージ容量等の詳細は画像にてご確認ください。

【注意事項】
・中古品であることをご理解の上、ご購入をお願いいたします。

AIは真贋を判定できません。状態は写真でご確認ください…
- **Keywords**: Apple, アップル, スマートフォン, スマホ, 本体, 携帯電話

### Test 4: Uniqlo t-shirt, 2 images, mercari, friendly

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"apparel","condition":"good"}
- **Latencias**: analyze 11073 ms · generate 6719 ms
- **Tokens**: analyze in 2904 / out 285 · generate in 757 / out 216
- **Coste**: ¥0.370
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: 【UNIQLO】ユニクロ コットン Tシャツ ブルー
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！
ユニクロのコットンTシャツ（ブルー）です。

【商品情報】
・ブランド：UNIQLO（ユニクロ）
・カラー：ブルー
・状態：目立った傷や汚れなし

使い勝手の良いシンプルなデザインです。
詳細なサイズや生地感につきましては、掲載写真をご確認ください。

即購入OKです。よろしくお願いいたします！

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: UNIQLO, ユニクロ, Tシャツ, コットン, ブルー, 青, トップス, カットソー

### Test 5: Nike sneakers, 5 images, mercari, professional

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 5
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"shoes","condition":"good"}
- **Latencias**: analyze 11485 ms · generate 6215 ms
- **Tokens**: analyze in 6170 / out 285 · generate in 757 / out 211
- **Coste**: ¥0.520
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: NIKE ナイキ スニーカー レッド 赤
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品概要】
・ブランド：NIKE（ナイキ）
・商品名：スニーカー
・カラー：レッド
・サイズ：画像にてご確認ください
・状態：目立った傷や汚れなし

【注意事項】
・商品の詳細な状態やサイズにつきましては、写真をご確認のうえご判断をお願いいたします。
・中古品につき、ご理解いただける方のご購入をお待ちしております。

AIは真贋を判定できません。状態は写真で…
- **Keywords**: NIKE, ナイキ, スニーカー, レッド, 赤, シューズ, 靴

### Test 6: LEGO set, 3 images, mercari, friendly

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"toy","condition":"like_new"}
- **Latencias**: analyze 12444 ms · generate 7112 ms
- **Tokens**: analyze in 3994 / out 276 · generate in 746 / out 177
- **Coste**: ¥0.390
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: おもちゃ 美品（状態は画像参照）
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

【商品内容】
・おもちゃ

【商品の状態】
・未使用に近い状態です。
・全体の詳しい状態は写真にてご確認ください。

【注意事項】
・写真に写っているものが全てとなります。
・気になる点がございましたらお気軽にご質問ください。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: おもちゃ, 玩具, 美品, キッズ, ホビー

### Test 7: Plush bear, 1 image, generic, standard

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: generic
- **Style**: standard
- **Form data**: {"category":"plush","condition":"good"}
- **Latencias**: analyze 12453 ms · generate 10536 ms
- **Tokens**: analyze in 1799 / out 272 · generate in 796 / out 201
- **Coste**: ¥0.190
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Build-A-Bear ぬいぐるみ ビルドアベア くま
- **Description (primeros 200 chars)**: Build-A-Bear（ビルドアベア）のぬいぐるみです。

【状態】
中古品です。商品の状態については、掲載写真にてご確認ください。

【内容物】
・ぬいぐるみ本体

【注意事項】
・商品の状態は写真でご確認ください。
・発送方法や梱包については、ご購入後に改めてご連絡いたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: Build-A-Bear, ビルドアベア, ぬいぐるみ, クマ, テディベア, キャラクター

### Test 8: Manga, 4 images, mercari, standard

- **Categoría**: books
- **Estado**: success
- **Imágenes**: 4
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"manga","condition":"like_new"}
- **Latencias**: analyze 10803 ms · generate 8090 ms
- **Tokens**: analyze in 5084 / out 292 · generate in 764 / out 186
- **Coste**: ¥0.460
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: 集英社 コミック 漫画 単行本 美品
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

【商品内容】
集英社 コミック本

【状態】
未使用に近い状態です。目立つ傷や汚れは見受けられません。
※状態の詳細は写真にてご確認ください。

【その他】
即購入可能です。丁寧に梱包して発送いたします。

AIは真贋を判定できません。状態は写真でご確認ください。…
- **Keywords**: 集英社, コミック, 漫画, マンガ, 単行本, 本

### Test 9: Casio watch, 6 images, mercari, professional

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 6
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"watch","condition":"good"}
- **Latencias**: analyze 13648 ms · generate 7910 ms
- **Tokens**: analyze in 7259 / out 307 · generate in 779 / out 207
- **Coste**: ¥0.580
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: CASIO カシオ 腕時計
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます。

CASIO（カシオ）の腕時計です。

【商品概要】
・ブランド：CASIO（カシオ）
・商品名：腕時計
・状態：目立った傷や汚れなし
・付属品：なし（本体のみ）

【状態・注意事項】
・商品の詳細な状態やデザインにつきましては、画像にてご確認ください。
・中古品であることを十分にご理解の上、ご購入をお願いいたします。

AIは真贋を判定できません。状態は写真で…
- **Keywords**: CASIO, カシオ, 腕時計, 時計, ウォッチ, ファッション

### Test 10: Ray-Ban sunglasses, 2 images, generic, friendly

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: generic
- **Style**: friendly
- **Form data**: {"category":"sunglasses","condition":"good"}
- **Latencias**: analyze 10826 ms · generate 8007 ms
- **Tokens**: analyze in 2888 / out 298 · generate in 754 / out 227
- **Coste**: ¥0.370
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓
- **Title generado**: Ray-Ban レイバン サングラス アイウェア ファッション小物
- **Description (primeros 200 chars)**: ご覧いただきありがとうございます！

Ray-Ban（レイバン）のサングラスです。

【商品情報】
・ブランド：Ray-Ban（レイバン）
・カテゴリ：サングラス
・状態：目立った大きなダメージのない良好な状態です。

【注意事項】
・付属品の有無やサイズ、型番等の詳細、状態については画像にてご確認ください。
・中古品となりますので、状態をご理解のうえご購入をお願いいたします。

AIは真贋を判定…
- **Keywords**: RayBan, レイバン, サングラス, アイウェア, メガネ, メンズ, レディース, ファッション小物, 定番

## 4. Test de fallback (H3.3 — REAL)

Ejecutado con `AI_FORCE_PRIMARY_FAIL=1` en el servidor. Esto
obliga al primario a fallar siempre; el wrapper
`runWithFallback` debe detectar la condición y delegar al
fallback configurado. El test se hace con servidores reales
y proveedores reales — no es un mock.

| Stage | Proveedor primario (intento) | Latencia primario | Proveedor fallback (respuesta) | Latencia fallback | HTTP | Zod | Verdict |
|---|---|---|---|---|---|---|---|
| analyze | `gemini/gemini-flash-latest` | 0 ms (forzado) | `openrouter/google/gemma-4-26b-a4b-it:free` | 16 635 ms | 200 | ✓ | ✓ PASS |
| generate | `gemini/gemini-flash-latest` | 0 ms (forzado) | `openrouter/google/gemma-4-26b-a4b-it:free` | 6 984 ms | 200 | ✓ | ✓ PASS |

**Decision headers emitidos** (`x-ai-decision`):

- `attempted`: `"fallback"`
- `reason`: `"forced_test"`
- `primary`: `{ provider: "gemini", model: "gemini-flash-latest", latencyMs: 0 }`
- `fallback`: `{ provider: "openrouter", model: "google/gemma-4-26b-a4b-it:free", latencyMs: 16635 }`
- `tokens`: `{ primaryIn: 0, primaryOut: 0, fallbackIn: 1799, fallbackOut: 297 }`
- `costJpy`: `0` (modelo gratuito)

**OVERALL: ✓ El flujo demuestra de forma real el cambio PRIMARY → FALLBACK.**

### 4.1 Fallback espontáneo en fase normal

Durante la fase A (10 tests con env normal) el **test 7** tuvo
un fallback **espontáneo** en la etapa de `generate`: el
proveedor Gemini devolvió un error transitorio y la ruta
cambió automáticamente al fallback Gemma 4 sin que el test
lo solicitara. Resultado:

- analyze: `gemini/gemini-flash-latest` (12.5 s, 1799/272 tokens)
- generate: `openrouter/google/gemma-4-26b-a4b-it:free` (10.5 s, 796/201 tokens, ¥0.000)
- Test status: ✓ success (el usuario no vio el error)

Esto valida el fallback en condiciones reales, no solo en
modo forzado.

## 5. Bugs encontrados y corregidos

1. **`MODEL_RATES` no incluía `gemini-flash-latest`**: añadido.
2. **Next.js no respetaba `VALIDATION_PORT`**: cambiado a `PORT` (convención Next.js).
3. **`process.kill(-pid, "SIGTERM")` colgaba el proceso en Windows**: reemplazado con `taskkill /T /F /PID`.
4. **`Invoke-WebRequest` fallaba en 4xx**: reemplazado con `Get-NetTCPConnection -State Listen`.
5. **Top-level await en probe**: envuelto en `main()`.
6. **Lint errors** (`prefer-const`, `no-require-imports`): corregidos.
7. **H3.3: Fallback no implementado**: `runWithFallback` + `AI_FORCE_PRIMARY_FAIL=1` añadido a las 3 API routes.

## 6. Recomendaciones para producción

1. **Primario**: `gemini-flash-latest` directo. Confirmado por el test real.
2. **Fallback**: `google/gemma-4-26b-a4b-it:free` (OpenRouter, gratuito). Confirmado por el test real.
3. **Logging**: cada transición PRIMARY → FALLBACK se loguea en stdout vía `[ai-fallback]`. Pendiente: persistir en `ai_usage_logs` (Fase 4).
4. **Manejo de errores**: el usuario nunca ve un 5xx mientras el fallback responda. Solo si AMBOS fallan se devuelve 502 con `AI_BOTH_FAILED` y la decisión completa.
5. **Re-benchmark mensual (MNT-002)**: los modelos gratuitos cambian. Re-correr `pnpm benchmark` cada mes.
6. **Test fallback en CI**: `pnpm exec tsx scripts/ai-benchmark/run-validation-with-fallback.ts` ejercita el camino completo.

## 5. Bugs encontrados y corregidos

(Si la sección está vacía, no se detectaron bugs en los 10 tests. Los bugs se documentan en este mismo informe durante la ejecución.)

## 6. Recomendaciones para producción

1. **Primario**: `gemini-flash-latest` directo, sin cambios.
2. **Fallback**: `google/gemma-4-26b-a4b-it:free` (OpenRouter) — funciona pero más lento.
3. **H3.3 (endurecimiento)**: añadir reintentos exponenciales en el servidor antes del fallback.
4. **Monitoreo**: el header `x-ai-usage` (no emitido todavía) debería incluirse en cada respuesta para alimentar `ai_usage_logs` en Fase 4.
5. **Re-benchmark mensual (MNT-002)**: los modelos gratuitos cambian. Re-correr `pnpm benchmark` cada mes.
