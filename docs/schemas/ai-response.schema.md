# Esquema de respuesta de IA — MeruQuick

> Este esquema se valida con Zod en el servidor. La IA **debe** responder
> en JSON que cumpla este contrato. Si la respuesta cruda no lo cumple,
> se intenta reparar; si no se puede, se rechaza con error legible.

## Principios

1. La IA **no inventa**: marca, modelo, defectos no visibles,
   autenticidad ni estado de funcionamiento se devuelven como `null` o
   no se incluyen cuando no hay seguridad.
2. Cada campo "inferido" lleva una `confidence` numérica `[0,1]`.
3. La IA **declara** lo que no sabe en `missingInformation` y
   `warnings`.
4. La separación entre **Etapa A** y **Etapa B** es estricta:
   - Etapa A: analiza imágenes + datos del usuario.
   - Etapa B: genera el listing final con el input ya validado.
5. El esquema final es japonés en los textos (`title`, `description`,
   `keywords`) pero los **nombres de campos** van en inglés (consistencia
   con el código).

---

## Etapa A — Análisis (`AnalyzeResult`)

Devuelve lo que la IA **observa** o **confirma** a partir de las
fotografías y los datos opcionales del usuario.

```jsonc
{
  "detectedProduct": {
    "name":         "string|null",   // nombre genérico del producto
    "brand":        "string|null",   // solo si es visible o confirmada
    "model":        "string|null",   // solo si es visible
    "category":     "string|null",   // ver taxonomía en apéndice
    "color":        "string|null",
    "size":         "string|null",   // talla o dimensiones
    "condition":    "string|null",   // 'new' | 'like_new' | 'good' | 'fair' | 'poor' | null
    "includedItems": ["string"],     // accesorios visibles; [] si ninguno
    "visibleDefects": ["string"]     // defectos visibles; [] si ninguno
  },
  "confidence": {
    "product":   0.0,                // 0..1
    "brand":     0.0,
    "model":     0.0,
    "condition": 0.0
  },
  "warnings": [
    "string"                         // avisos que la UI debe mostrar
  ],
  "missingInformation": [
    "string"                         // preguntas para el vendedor
  ],
  "recommendedPhotos": [
    "string"                         // sugerencia de foto adicional
  ]
}
```

### Reglas de la Etapa A

- `brand` y `model` solo si la IA está razonablemente segura. Si duda,
  `null`.
- `condition` debe ser uno de los valores enumerados. Si no se puede
  estimar, `null`.
- `visibleDefects` se describe con frases cortas, sin inventar. Si no
  se ven defectos, `[]`.
- `includedItems` se basa en lo que aparece en la imagen, no en
  suposiciones.
- `warnings` puede incluir, por ejemplo:
  - "La etiqueta de marca no es legible; verifica la marca real."
  - "La imagen está borrosa; añade una foto más nítida."
- `missingInformation` sugiere al usuario confirmar:
  - "¿El producto funciona correctamente?"
  - "¿Incluye caja, manual o accesorios originales?"
- `recommendedPhotos` propone tomas adicionales:
  - "Foto del reverso del producto."
  - "Foto del número de serie."

---

## Etapa B — Generación (`ListingResult`)

Genera el listing final en el idioma y estilo solicitados. Se alimenta
de la Etapa A **ya validada y corregida por el usuario**.

```jsonc
{
  "title":       "string",          // ≤ 80 caracteres (Mercari, Yahoo)
  "description": "string",          // ≤ 1000 caracteres (orientativo)
  "keywords":    ["string"],        // 5..15 términos cortos
  "style":       "standard" | "professional" | "friendly",
  "language":    "ja"               // BCP-47
}
```

### Reglas de la Etapa B

- El texto se escribe en el `language` solicitado. Por defecto `ja`.
- `title` no incluye precios ni claims de autenticidad.
- `description` describe **solo** lo que el vendedor confirmó o es
  visible. Si falta información, lo señala honestamente.
- `keywords` son términos de búsqueda naturales, no hashtags.
- Si la `detectedProduct.condition` es `null` en la entrada, la
  descripción **no** afirma un estado; usa frases como「状態は写真を
  ご確認ください」 ("verifique el estado en las fotos").

---

## Esquemas Zod (referencia)

> Se materializan en la Fase 3 en `src/schemas/ai-analysis.ts` y
> `src/schemas/ai-generation.ts`. Aquí se documenta el contrato.

### `analyzeResultSchema`

```ts
const conditionEnum = z.enum([
  'new', 'like_new', 'good', 'fair', 'poor'
]);

const detectedProductSchema = z.object({
  name:          z.string().max(120).nullable(),
  brand:         z.string().max(80).nullable(),
  model:         z.string().max(80).nullable(),
  category:      z.string().max(60).nullable(),
  color:         z.string().max(40).nullable(),
  size:          z.string().max(40).nullable(),
  condition:     conditionEnum.nullable(),
  includedItems: z.array(z.string().max(80)).max(20),
  visibleDefects:z.array(z.string().max(200)).max(20)
});

const confidenceSchema = z.object({
  product:   z.number().min(0).max(1),
  brand:     z.number().min(0).max(1),
  model:     z.number().min(0).max(1),
  condition: z.number().min(0).max(1)
});

export const analyzeResultSchema = z.object({
  detectedProduct:     detectedProductSchema,
  confidence:          confidenceSchema,
  warnings:            z.array(z.string().max(300)).max(20),
  missingInformation:  z.array(z.string().max(300)).max(20),
  recommendedPhotos:   z.array(z.string().max(200)).max(10)
});
```

### `listingResultSchema`

```ts
const styleEnum = z.enum(['standard', 'professional', 'friendly']);

export const listingResultSchema = z.object({
  title:       z.string().min(1).max(80),
  description: z.string().min(1).max(2000),
  keywords:    z.array(z.string().min(1).max(40)).min(1).max(20),
  style:       styleEnum,
  language:    z.string().min(2).max(10)
});
```

---

## Política de validación

1. La respuesta cruda se recibe como texto.
2. Se intenta `JSON.parse`. Si falla, se devuelve `502` con código
   `AI_INVALID_JSON`.
3. Se valida con el esquema Zod correspondiente.
4. Si falla, se reintenta una vez con un prompt de reparación
   ("The previous response was not valid JSON. Return only the JSON
   matching the schema.").
5. Si vuelve a fallar, `502 AI_SCHEMA_MISMATCH` con mensaje
   user-friendly: 「AIからの回答を解析できませんでした。もう一度お試し
   ください。」
6. Los campos que la IA no rellenó correctamente se descartan; **no**
   se inventan valores por defecto.

---

## Apéndice — Taxonomía de categorías (orientativa)

Se mantiene en `src/lib/categories.ts` (Fase 3). Valores sugeridos:

- `electronics` (家電・スマホ・カメラ)
- `fashion_men` (メンズ)
- `fashion_women` (レディース)
- `kids_baby` (キッズ・ベビー)
- `beauty` (コスメ・美容)
- `home` (インテリア・住まい)
- `kitchen` (キッチン・日用品)
- `sports` (スポーツ・レジャー)
- `hobby` (ホビー・楽器・アート)
- `books_music` (本・音楽・ゲーム)
- `food` (食品・飲料・酒)
- `auto` (自動車・オートバイ)
- `other`

La taxonomía puede ampliarse; el campo es libre (`z.string()`) en el
MVP para no atarnos.

---

## Apéndice — Estimación de coste

Función pura en `src/lib/utils/cost.ts`:

```ts
// Precios orientativos. Se mantienen como constantes actualizables.
export function estimateCostJpy(
  provider: 'gemini' | 'openrouter' | 'mock',
  model: string,
  inputTokens: number,
  outputTokens: number,
  images: number
): number { /* ... */ }
```

Se llama al construir el log `ai_usage_logs`.
