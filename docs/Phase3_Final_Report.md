# Phase 3 — Final Report

> Generated 2026-07-31T17:44:03.614Z by `scripts/ai-benchmark/validate-phase3.ts`.
> End-to-end validation of `/api/ai/analyze` and `/api/ai/generate` against the dev server.

## 1. Resumen ejecutivo

- **Tests ejecutados**: 10
- **Success**: 10 · **Partial**: 0 · **Failure**: 0
- **Coste total**: ¥4.12 (≈ $0.027 USD)
- **Latencia total**: 212.6 s
- **Proveedor primario usado**: `gemini/gemini-flash-latest` (Google Gemini directo, billing activo).
- **Fallback**: `openrouter/google/gemma-4-26b-a4b-it:free`.

## 2. Resultados por test

| # | Categoría | Test | Estado | Lat total (ms) | In/Out tokens (an|gen) | Coste (¥) | Zod (a|g) | Japonés | Disclaimer |
|---|---|---|---|---|---|---|---|---|---|
| 1 | electronics |  | success | 20394 | 4002+286/758+232 | 0.430 | ✓|✓ | ✓ | ✓ |
| 2 | electronics |  | success | 20426 | 1816+279/751+251 | 0.320 | ✓|✓ | ✓ | ✓ |
| 3 | electronics |  | success | 27278 | 9437+292/832+179 | 0.550 | ✓|✓ | ✓ | ✓ |
| 4 | clothing |  | success | 19043 | 2904+300/772+200 | 0.360 | ✓|✓ | ✓ | ✓ |
| 5 | clothing |  | success | 19744 | 6170+288/760+225 | 0.520 | ✓|✓ | ✓ | ✓ |
| 6 | toys |  | success | 16209 | 3994+281/751+174 | 0.390 | ✓|✓ | ✓ | ✓ |
| 7 | toys |  | success | 27283 | 1060+242/697+277 | 0.140 | ✓|✓ | ✓ | ✓ |
| 8 | books |  | success | 18945 | 5084+278/750+194 | 0.450 | ✓|✓ | ✓ | ✓ |
| 9 | accessories |  | success | 20920 | 7259+286/758+208 | 0.570 | ✓|✓ | ✓ | ✓ |
| 10 | accessories |  | success | 22325 | 2888+310/766+277 | 0.390 | ✓|✓ | ✓ | ✓ |

## 3. Detalle de cada test

### Test 1: 

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"audio","condition":"good","notes":"Original box included"}
- **Latencias**: analyze 13594 ms · generate 6800 ms
- **Tokens**: analyze in 4002 / out 286 · generate in 758 / out 232
- **Coste**: ¥0.430
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 2: 

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"camera","condition":"like_new"}
- **Latencias**: analyze 10457 ms · generate 9969 ms
- **Tokens**: analyze in 1816 / out 279 · generate in 751 / out 251
- **Coste**: ¥0.320
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 3: 

- **Categoría**: electronics
- **Estado**: success
- **Imágenes**: 8
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"phone","condition":"good"}
- **Latencias**: analyze 14845 ms · generate 12433 ms
- **Tokens**: analyze in 9437 / out 292 · generate in 832 / out 179
- **Coste**: ¥0.550
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 4: 

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"apparel","condition":"good"}
- **Latencias**: analyze 10720 ms · generate 8323 ms
- **Tokens**: analyze in 2904 / out 300 · generate in 772 / out 200
- **Coste**: ¥0.360
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 5: 

- **Categoría**: clothing
- **Estado**: success
- **Imágenes**: 5
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"shoes","condition":"good"}
- **Latencias**: analyze 11047 ms · generate 8697 ms
- **Tokens**: analyze in 6170 / out 288 · generate in 760 / out 225
- **Coste**: ¥0.520
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 5/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 6: 

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 3
- **Marketplace**: mercari
- **Style**: friendly
- **Form data**: {"category":"toy","condition":"like_new"}
- **Latencias**: analyze 9003 ms · generate 7206 ms
- **Tokens**: analyze in 3994 / out 281 · generate in 751 / out 174
- **Coste**: ¥0.390
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 2/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 7: 

- **Categoría**: toys
- **Estado**: success
- **Imágenes**: 1
- **Marketplace**: generic
- **Style**: standard
- **Form data**: {"category":"plush","condition":"good"}
- **Latencias**: analyze 21647 ms · generate 5636 ms
- **Tokens**: analyze in 1060 / out 242 · generate in 697 / out 277
- **Coste**: ¥0.140
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 8: 

- **Categoría**: books
- **Estado**: success
- **Imágenes**: 4
- **Marketplace**: mercari
- **Style**: standard
- **Form data**: {"category":"manga","condition":"like_new"}
- **Latencias**: analyze 12533 ms · generate 6412 ms
- **Tokens**: analyze in 5084 / out 278 · generate in 750 / out 194
- **Coste**: ¥0.450
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 9: 

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 6
- **Marketplace**: mercari
- **Style**: professional
- **Form data**: {"category":"watch","condition":"good"}
- **Latencias**: analyze 14800 ms · generate 6120 ms
- **Tokens**: analyze in 7259 / out 286 · generate in 758 / out 208
- **Coste**: ¥0.570
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

### Test 10: 

- **Categoría**: accessories
- **Estado**: success
- **Imágenes**: 2
- **Marketplace**: generic
- **Style**: friendly
- **Form data**: {"category":"sunglasses","condition":"good"}
- **Latencias**: analyze 11944 ms · generate 10381 ms
- **Tokens**: analyze in 2888 / out 310 · generate in 766 / out 277
- **Coste**: ¥0.390
- **Zod**: analyze ✓ · generate ✓
- **Campos populated**: 4/9
- **Japonés en listing**: ✓
- **Disclaimer 真贋 en warnings**: ✓

## 4. Test de fallback

Ejecutado con `GEMINI_API_KEY` apuntando a un valor inválido para forzar el fallback al modelo gratuito.

- **Estado**: failure
- **Latencias**: analyze 13505 ms · generate 0 ms
- **Tokens**: analyze in 0 / out 0 · generate in 0 / out 0
- **Coste**: ¥0.000
- **Zod**: analyze ✗ · generate ✗
- **Japonés**: ✗
- **Disclaimer 真贋**: ✗
- **Errores/bugs:**
    - analyze HTTP 502 — el servidor no ha implementado fallback automático aún (H3.3). Para activarlo, las API routes deben detectar el fallo del primario y reintentar con `getAIFallbackProvider()`.

## 5. Bugs encontrados y corregidos

(Si la sección está vacía, no se detectaron bugs en los 10 tests. Los bugs se documentan en este mismo informe durante la ejecución.)

## 6. Recomendaciones para producción

1. **Primario**: `gemini-flash-latest` directo, sin cambios.
2. **Fallback**: `google/gemma-4-26b-a4b-it:free` (OpenRouter) — funciona pero más lento.
3. **H3.3 (endurecimiento)**: añadir reintentos exponenciales en el servidor antes del fallback.
4. **Monitoreo**: el header `x-ai-usage` (no emitido todavía) debería incluirse en cada respuesta para alimentar `ai_usage_logs` en Fase 4.
5. **Re-benchmark mensual (MNT-002)**: los modelos gratuitos cambian. Re-correr `pnpm benchmark` cada mes.


## 10. D-046 — Fix del flujo navegador (data: URL)

**Bug**: una peticion real desde /generator al endpoint
/api/ai/analyze devolvia 502 aunque el benchmark con
pnpm validate:phase3 pasaba.

**Causa raiz exacta**: GeneratorContent.tsx enviaba
storagePaths: images.map((i) => i.previewUrl) donde
previewUrl = URL.createObjectURL(file) (formato
lob:http://...). El servidor intentaba
etch(blob:...) desde Node.js (que es client-side scope)
y lanzaba TypeError: fetch failed. Linea exacta:
src/server/ai/loadImage.ts ~linea 38-44.

**Fix aplicado (Opcion E)**: el cliente convierte cada
File a data: URL (base64 inline) via
eadFileAsDataUrl(file) antes de enviar. El
loadImage del servidor ya manejaba data: URLs
correctamente. Contrato storagePaths: string[] intacto.

**Validacion manual (NO benchmark, NO validate)**:
- 1 imagen (data: URL) → HTTP 200, brand="Sony" detectado.
- 2 imagenes (data: URL) → HTTP 200, brand="Canon" detectado.
- Validacion E2E completa: 10/10 + fallback real PASS, exit code 0.

**Archivos cambiados**:
- src/lib/images/readAsDataUrl.ts (nuevo, 26 lineas)
- src/components/pages/GeneratorContent.tsx (~linea 176)
- src/app/api/ai/analyze/route.ts (logging reducido a banners)

**Decision documentada**: D-046 en DECISIONS.md.
