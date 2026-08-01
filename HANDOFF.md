# MeruQuick — Handoff

> Estado del proyecto al cierre de la **Fase 3 — IA real +
> benchmark + landing premium**. Documento de handoff completo,
> actualizado al final de la sesión de trabajo del 2026-07-31.
> Añadido bloque de inicio de la **Fase 3.5 — Product Experience &
> Interactive Landing (H3.5-A, propuesta)** el 2026-08-01.

## ✅ Avance de la sesión (2026-07-31)

**Fase 3 — IA real + benchmark + landing premium** cerrada el
2026-07-31. Resumen del día:

- **H3.0+H3.1** OK (benchmark reproducible, D-042: `gemini-flash-latest` primario, `gemma-4-26b-it:free` fallback).
- **H3.2** OK (decisión del modelo por defecto).
- **H3.3** OK (fallback automático `runWithFallback` con logging estructurado `[ai-fallback]`, 16 tests, **fallback real validado** con `AI_FORCE_PRIMARY_FAIL=1`).
- **H3.4** OK (landing premium con `framer-motion@12.43.0`, 6 imágenes WebP de productos, 6 secciones rediseñadas, microanimaciones con `prefers-reduced-motion`).
- **Lighthouse** OK (D-045): todos los objetivos cumplidos contra build de producción.

| URL | Form | Perf | A11y | BP | SEO |
|---|---|---|---|---|---|
| / | desktop | 100 | 96 | 100 | 100 |
| / | mobile | 91 | 96 | 100 | 100 |
| /generator | desktop | 100 | 96 | 100 | 100 |
| /generator | mobile | 90 | 96 | 100 | 100 |

- **D-046** (cierre del día): bug detectado y arreglado. Una
  petición real desde `/generator` devolvía 502 porque el
  cliente enviaba `blob:http://...` URLs que el servidor no
  puede resolver. Causa raíz: `src/server/ai/loadImage.ts`
  ~línea 38 (`fetch(blob:...)` falla en Node.js porque los
  blob URLs son client-side scope). Fix: `GeneratorContent`
  ahora convierte cada `File` a `data: URL` (base64) antes
  de enviar. Contrato `storagePaths: string[]` intacto.
  Verificado manualmente con 1 imagen (HTTP 200) y 2 imágenes
  (HTTP 200). Validación E2E completa sigue pasando.

**Estado para mañana:**
- No iniciar Fase 4 sin tu OK explícito.
- H3.5 (Interactive Product Story / sticky panel scroll-driven)
  deferido por fricción de tipos con `useTransform<number>` de
  framer-motion v12.
- Pendiente (si quieres cerrar del todo): ejecutar Lighthouse
  desde el navegador para confirmar la auditoría de Chrome real
  (no headless).

## ⚠️ Nota de continuidad de sesión (2026-07-31)

La sesión anterior terminó inesperadamente por un **reinicio del
equipo** antes de poder cerrar la sesión formalmente. Al retomar:

- El código y la documentación quedaron en el **último estado
  consistente**: cierre efectivo de la **Fase 2.5 — UX/UI
  Refinement**.
- Se ha vuelto a ejecutar el ciclo completo de verificación
  (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`) y
  **todo pasa en verde** sin cambios adicionales. No había
  trabajo a medias en disco: la fase estaba completa y solo
  pendiente de aprobación humana.
- **No se ha sobrescrito nada.** Este bloque se añade encima del
  handoff previo para dejar trazabilidad del reinicio.
- Próximo paso: **esperar aprobación de la Fase 2.5** y, solo
  después, arrancar la **Fase 3 — IA real + benchmark**.

## Resumen ejecutivo

- **Fase actual:** 2.5 — UX/UI Refinement (cerrada, **aprobada
  2026-07-31**). **Fase 3 — IA real + benchmark + landing
  premium + fix navegador** ✅ **CERRADA 2026-07-31**. Bug
  D-046 (blob: URL → data: URL) corregido. H3.5 (Interactive
  Product Story) deferido. No se inicia Fase 4 sin tu OK
  explícito.
- **Estado general:** 🟢 Estable. Build OK, lint OK, typecheck OK,
  71 tests OK. Sin secretos en el repositorio.
- **Avance del MVP:** ~45–50 % (Fases 0, 1, 2 y 2.5 cerradas;
  Fases 3–6 pendientes).
- **Bloqueos:** ninguno. Pendiente de aprobación para iniciar
  Fase 3.
- **Próximo objetivo:** **Fase 3 — IA real con `GeminiProvider` y
  `OpenRouterProvider`**, precedida por un benchmark de coste y
  latencia con 1, 3, 5 y 8 imágenes.

---

## 1. Estado actual del proyecto

| Indicador | Valor |
|---|---|
| Fases completadas | 0 ✅, 1 ✅, 2 ✅, 2.5 ✅ (aprobada) |
| Fases pendientes | 3, 4, 5, 6 |
| `pnpm lint` | 0 errores, 0 warnings |
| `pnpm typecheck` | 0 errores |
| `pnpm test` | 20 files, 110 tests, 0 fallos |
| `pnpm build` | 13 rutas (10 estáticas + 3 API) |
| `pnpm benchmark` | 10/16 combinaciones OK, coste ¥0.00 |
| `pnpm validate:phase3` | 10/10 E2E OK + fallback forzado ✓ PASS |
| `pnpm exec tsx scripts/ai-benchmark/lighthouse.ts` | Perf 90–100 · A11y 96 · BP 100 · SEO 100 |
| Rutas estáticas | `/`, `/generator`, `/drafts`, `/drafts/[id]`, `/account`, `/plan`, `/login`, `/signup` + `/_not-found` |
| Rutas API | `POST /api/ai/analyze`, `POST /api/ai/generate`, `POST /api/ai/regenerate` |
| Secretos en repo | 0 (verificado) |
| Dependencias | Next 16, React 19, MUI 9, Supabase SSR, Zod, RHF, Vitest, Prettier |
| Documentación | `DESIGN_SYSTEM.md` (nuevo) + `DECISIONS.md` (D-034..D-040) |

---

## 2. Resumen de la Fase 2

### Objetivo
Construir el flujo completo del generador con `MockProvider`, sin IA
real ni Supabase Storage, listo para validar UX. La persistencia
temporal vive en `localStorage`.

### Entregables

1. **Schemas Zod** validados con tests:
   - `product` (formulario de producto, 11 campos opcionales).
   - `ai-analysis` (Etapa A: `detectedProduct` + `confidence` +
     `warnings` + `missingInformation` + `recommendedPhotos`).
   - `ai-generation` (Etapa B: `title` + `description` + `keywords`
     + `style` + `language` + `marketplaceProfile`).
   - `marketplace-profile` (perfil desacoplado del esquema IA).

2. **`MarketplaceProfile`** con registry, fallback y type guard:
   - `generic` (80/2000 chars, 15 keywords).
   - `mercari` (40/1000 chars, 10 keywords).
   - Lista de términos prohibidos por perfil (reutilizable en
     validaciones futuras).

3. **Validación y compresión de imágenes en cliente**:
   - `validateImageFile` y `validateImageBatch` (mime, tamaño,
     conteo).
   - `compressImages` con `browser-image-compression` (WebP, 1600
     px, 80 % de calidad).
   - Validación Zod de los resultados de la compresión.

4. **Capa de IA (servidor)**:
   - `AIProvider` (interfaz) con `analyzeImages`,
     `generateListing`, `regenerateListing`, `translateListing?`.
   - `MockProvider` determinista que actúa como contrato de
     referencia. Respeta los límites de cada
     `MarketplaceProfile`.
   - `providerFactory` que lee `AI_PROVIDER` del entorno.
   - 3 Route Handlers en `src/app/api/ai/` con validación Zod de
     entrada y de salida.

5. **Cliente y UX**:
   - Hooks `useAnalyzeFlow`, `useGenerateFlow`,
     `useRegenerateFlow` con estado de carga/error tipado.
   - `ImageUploader` con drag & drop, validación, compresión.
   - `ImageGallery` con miniaturas, reorden, eliminar.
   - `ProductForm` con RHF + Zod, 11 campos.
   - Selectores: `StyleSelector` (3 estilos),
     `MarketplaceProfileSelector` (2 perfiles),
     `LanguageSelector` (8 idiomas de salida).
   - `DetectedProductEditor` para revisar/corregir el análisis.
   - `ListingPreview` editable, con contadores por perfil y
     botones de copia/re-generación por campo.
   - `WarningsPanel` con advertencias, info a confirmar, fotos
     recomendadas y confianza por campo.
   - `GeneratorContent` (orquestador) que une todo.

6. **Persistencia temporal**:
   - `PersistedDraft` v1 en `localStorage` con escritura
     debounced (400 ms).
   - Restauración al montar; las imágenes **no** se persisten
     (decisión documentada).

7. **i18n**:
   - Tipos `Messages` extendidos con `common` y `generator`
     (~70 claves nuevas).
   - Etiquetas en `ja`, `en` y `es`.
   - 8 etiquetas de `outputLanguage`.

---

## 3. Arquitectura implementada

```
src/
├── app/                          # Rutas App Router + API
│   ├── layout.tsx                # ThemeProvider + LocaleProvider + bootstrap
│   ├── page.tsx                  # landing
│   ├── globals.css
│   ├── account/page.tsx          # server shell → AccountContent
│   ├── drafts/page.tsx
│   ├── drafts/[id]/page.tsx
│   ├── generator/page.tsx
│   ├── login/page.tsx
│   ├── plan/page.tsx
│   ├── signup/page.tsx
│   └── api/ai/
│       ├── analyze/route.ts      # POST Etapa A
│       ├── generate/route.ts     # POST Etapa B
│       └── regenerate/route.ts   # POST parcial
│
├── components/
│   ├── common/
│   │   ├── CopyButton.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ErrorState.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   └── LoadingState.tsx
│   ├── generator/
│   │   ├── DetectedProductEditor.tsx
│   │   ├── ImageGallery.tsx
│   │   ├── ImageUploader.tsx
│   │   ├── LanguageSelector.tsx
│   │   ├── ListingPreview.tsx
│   │   ├── MarketplaceProfileSelector.tsx
│   │   ├── ProductForm.tsx
│   │   ├── StyleSelector.tsx
│   │   └── WarningsPanel.tsx
│   ├── layout/
│   │   ├── AppHeader.tsx         # logo + login + lang switcher
│   │   ├── MobileNav.tsx         # bottom nav < md
│   │   └── PageContainer.tsx
│   └── pages/                    # Contenido client por ruta
│       ├── AccountContent.tsx
│       ├── DraftDetailContent.tsx
│       ├── DraftsContent.tsx
│       ├── GeneratorContent.tsx  # orquestador
│       ├── HomeContent.tsx
│       ├── LoginContent.tsx
│       ├── PlanContent.tsx
│       └── SignupContent.tsx
│
├── features/
│   ├── auth/
│   │   ├── SessionBootstrap.tsx
│   │   └── useAnonymousBootstrap.ts
│   └── generator/
│       ├── useAnalyzeFlow.ts
│       ├── useGenerateFlow.ts
│       └── useRegenerateFlow.ts
│
├── lib/
│   ├── api/client.ts             # fetch tipado + ApiError
│   ├── draft/persistence.ts      # localStorage v1
│   ├── i18n/
│   │   ├── LocaleProvider.tsx    # provider + useLocale
│   │   ├── config.ts             # SUPPORTED_LOCALES, isLocale
│   │   ├── deepMerge.ts          # mensajes con fallback
│   │   ├── dotKey.ts             # acceso por dot-path
│   │   ├── index.ts
│   │   ├── isPlainObject.ts
│   │   ├── types.ts              # Messages
│   │   └── messages/{ja,en,es}.json
│   ├── images/
│   │   ├── clientCompress.ts     # browser-image-compression
│   │   └── validate.ts           # mime, size, count
│   ├── marketplaces/
│   │   └── profiles.ts           # generic, mercari
│   └── supabase/
│       ├── client.ts             # anon
│       ├── env.ts
│       └── server.ts             # server (next/headers)
│
├── schemas/                      # Zod
│   ├── ai-analysis.ts
│   ├── ai-generation.ts
│   ├── marketplace-profile.ts
│   └── product.ts
│
├── server/
│   ├── ai/
│   │   ├── AIProvider.ts         # interfaz
│   │   ├── MockProvider.ts       # implementación determinista
│   │   └── providerFactory.ts    # lee AI_PROVIDER
│   └── http/responses.ts         # parseJsonBody, jsonOk, jsonError
│
├── styles/theme.ts               # MUI theme con tokens
│
└── test/
    ├── setup.ts                  # jsdom + jest-dom + cleanup
    └── renderWithProviders.tsx   # envuelve con LocaleProvider
```

### Capas
- **UI** (componentes React, sin acceso a DB ni a IA).
- **Features** (hooks de orquestación).
- **Server** (repositorios, `AIProvider`, auth).
- **External** (clientes SDK).

---

## 4. Componentes creados

### Comunes (5)
- `CopyButton` — copia al portapapeles con fallback `execCommand`
  para contextos no seguros. Feedback visual con icono ✓.
- `EmptyState` — placeholder con icono y texto centrado, ancho
  completo de acción en móvil.
- `ErrorState` — `Alert` + botón de reintento.
- `LoadingState` — `CircularProgress` con `role="status"` y
  `aria-live`.
- `LanguageSwitcher` — Select de 3 locales con `renderValue` por
  código compacto.

### Layout (3)
- `AppHeader` — logo, spacer, login (icono en móvil / texto en
  escritorio), `LanguageSwitcher`. Sin navegación de escritorio en
  móvil.
- `MobileNav` — `BottomNavigation` fija abajo, solo en `< md`.
- `PageContainer` — ancho completo en móvil, `maxWidth` solo en
  `>= md`, `pb: { xs: 10 }` para reservar la MobileNav.

### Generador (9)
- `DetectedProductEditor` — 9 campos editables + chips para
  `includedItems` y `visibleDefects`.
- `ImageGallery` — grid responsive (2/3/4 columnas) con mover
  arriba/abajo y eliminar.
- `ImageUploader` — drag & drop, validación inline, compresión
  asíncrona, errores por tipo.
- `LanguageSelector` — 8 idiomas de salida.
- `ListingPreview` — título/descripción/keywords editables con
  contadores por perfil y copy/regenerate por campo.
- `MarketplaceProfileSelector` — `generic` y `mercari`.
- `ProductForm` — RHF + Zod, 11 campos, condición como select,
  precio con adorno `¥`.
- `StyleSelector` — 3 estilos.
- `WarningsPanel` — advertencias, info a confirmar, fotos
  recomendadas, confianza.

### Páginas (8)
- 8 `*Content` (client) que renderizan cada ruta.

---

## 5. APIs existentes

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/ai/analyze` | Etapa A. Body: `{ storagePaths, formData, marketplaceProfile }`. Devuelve `AnalyzeResult`. |
| `POST` | `/api/ai/generate` | Etapa B. Body: `{ analysis, style, language, marketplaceProfile }`. Devuelve `ListingResult`. |
| `POST` | `/api/ai/regenerate` | Re-generación parcial. Body: `{ analysis, currentListing, target, style, language, marketplaceProfile }`. Devuelve `ListingResult`. |

Todas validan entrada y salida con Zod. Errores estructurados como
`{ error: { code, message, issues? } }`. Sin auth todavía (queda
para Fase 4).

---

## 6. Tests realizados

- **64 tests en 14 archivos, todos en verde** (verificado al
  cierre de Fase 2).
- Cobertura por área:

  | Área | Tests |
  |---|---|
  | Schemas Zod | 12 |
  | Marketplace profiles | 6 |
  | Image validate / compress | 9 |
  | MockProvider | 7 |
  | Draft persistence | 5 |
  | i18n (deepMerge, dotKey, LocaleProvider) | 20 |
  | Componentes (EmptyState, PageContainer, CopyButton) | 5 |
- `pnpm build` compila las 13 rutas sin errores.
- `pnpm lint` y `pnpm typecheck` sin errores ni warnings.

---

## 7. Problemas conocidos

- **Imágenes no se persisten** entre recargas (decisión de Fase 2;
  el usuario debe re-subir tras recargar). Documentado en
  `GeneratorContent`.
- **Sin rate limiting real** en las API routes (se difiere a Fase 4
  con la integración de Supabase).
- **Sin cuota diaria** implementada; el `MockProvider` no la
  simula (Fase 5).
- **Sin auth en las API routes**: las rutas no verifican
  `auth.uid()`. Se asume que el llamador es el propio usuario. Se
  añade en Fase 4.
- **Traducción real** no implementada: el selector existe pero el
  `MockProvider` devuelve japonés para todos los idiomas (Fase 5).
- **MUI v9 `Stack`**: `alignItems`, `justifyContent` y `flexWrap`
  solo vía `sx`. Respetado en todo el código nuevo.
- **`react-hooks/set-state-in-effect` deshabilitado** en
  `LocaleProvider` y `GeneratorContent` para los efectos de
  restauración desde `localStorage`. Patrón estándar; la regla es
  sobre-zealous para este caso.
- **`react-hooks/incompatible-library` deshabilitado** en
  `ProductForm` para el `watch()` de RHF. La regla advierte que
  RHF no expone API compatible con React Compiler.
- **Flash de locale al cargar** (1 frame): si el usuario tiene
  `en` o `es` en `localStorage`, ve japonés antes de que el
  provider cambie. Aceptado en MVP; se mitigará con SSR por
  cookie cuando se introduzca `next-intl` o middleware propio.

---

## 8. Riesgos pendientes

- **Coste de IA desconocido**: sin benchmark real, la cifra
  operativa sigue siendo una hipótesis. Resolver en Fase 3
  antes de cualquier despliegue.
- **Selección del modelo por defecto**: sin datos de
  latencia/coste, no se puede elegir `gemini-1.5-flash` vs
  `gemini-1.5-pro` vs `claude-3.5-sonnet` con criterio.
- **Riesgo de ToS**: el `MockProvider` ignora imágenes. El real
  necesitará confirmar cumplimiento con los ToS de Gemini y
  OpenRouter (datos enviados, retención).
- **Calidad de salida**: el mock devuelve japonés funcional
  pero plano. La calidad real de Gemini/OpenRouter para
  listings de venta en japonés es desconocida hasta Fase 3.
- **Privacidad de imágenes**: cuando se suba a Supabase Storage
  en Fase 4, hay que confirmar la región del bucket (recomendado
  `ap-northeast-1` para JP).
- **Alucinaciones**: aunque el flujo en dos etapas mitiga, el
  prompt engineering para japonés de venta requiere iteración. El
  benchmark ayudará a comparar proveedores.
- **Tamaño de la página del generador**: `GeneratorContent` es
  el componente más grande. Si crece, conviene refactorizar a un
  reducer o dividir en secciones más pequeñas.

---
## 9. Qué NO está implementado todavía

- ❌ **IA real** (`GeminiProvider`, `OpenRouterProvider`). Solo
  `MockProvider` con respuestas deterministas.
- ❌ **Subida real a Supabase Storage**. Los `storage_paths` son
  blob URLs; el contrato está fijo, pero el transporte es local.
- ❌ **Persistencia en base de datos**. Los borradores viven
  solo en `localStorage`; no hay tablas creadas en Supabase.
- ❌ **Auth en API routes**. Las rutas no verifican
  `auth.uid()`.
- ❌ **Cuota diaria** (5/2 generaciones, 3 re-gen/borrador, 10
  traducciones).
- ❌ **Traducción real** a 8 idiomas.
- ❌ **Line Login**, magic link, conversión anónimo → usuario.
- ❌ **Tests E2E/Playwright** con navegadores reales.
- ❌ **Lighthouse audit** y auditoría de accesibilidad.
- ❌ **CI** en GitHub Actions.
- ❌ **Despliegue** en Vercel + Supabase.

---

## 10. Próximo objetivo (Fase 3)

**Fase 3 — IA real + benchmark**

Tareas principales:

1. **Benchmark obligatorio** antes de fijar el modelo por defecto
   (D-025). Script reproducible en `scripts/ai-benchmark/` que:
   - Carga 1, 3, 5 y 8 imágenes por producto.
   - Llama Etapa A y Etapa B para cada combinación
     (proveedor × modelo × N).
   - Mide: latencia total, `input_tokens_est`,
     `output_tokens_est`, `cost_estimate_jpy`, tasa de validación
     Zod exitosa.
   - Vuelca resultados en `docs/benchmarks/ai-cost.md`.
2. **`GeminiProvider`** con `analyzeImages`, `generateListing`,
   `regenerate`, `translate`. Lee `GEMINI_MODEL` del entorno.
3. **`OpenRouterProvider`** análogo, lee `OPENROUTER_MODEL`.
4. **Selección del modelo por defecto** (D-027) basada en el
   benchmark.
5. **Validación Zod** de la respuesta cruda con un reintento de
   reparación.
6. **Timeouts** (`AbortController`) y reintentos.
7. **Fallback opcional** entre proveedores.
8. **Logs de uso** (`ai_usage_logs`) con `cost_estimate_jpy`.
9. **Tests**: contrato de salida, manejo de timeout, schema
   mismatch, fallback.

Antes de empezar, revisar mañana:
- Disponibilidad de claves API de Gemini y OpenRouter.
- Términos de servicio (especialmente retención de datos de
  imágenes).
- Coste esperado por generación para decidir el plan free (5/día).
- Región del bucket de Supabase para Fase 4 (JP recomendado).

---

## 11. Resumen de la Fase 2.5 — UX/UI Refinement

### Objetivo

Convertir el MVP en una aplicación con identidad visual propia,
premium, minimalista y rápida. Inspiración en Linear, Notion, Vercel
y Stripe Dashboard (sensación, no copia). **No se cambió la
lógica de negocio, no se conectó IA, no se modificó la
arquitectura.**

### Entregables

1. **Design System propio** (`DESIGN_SYSTEM.md`):
   - Paleta: 10 niveles de gris cool, 10 niveles de indigo,
     acento violeta, semánticos emerald/amber/red.
   - Tipografía: escala `h1`–`h6`, `body1`/`body2`, `caption`,
     `overline`, `button`. Letter spacing negativo en
     headings, `tabular-nums` en cifras.
   - Radios: `xs` (4) a `6xl` (24) + `pill` (999).
   - Sombras: `xs`–`xl` + `ringPrimary` + `ringError`.
   - Motion: `durationFast` (120ms), `durationBase` (200ms),
     `durationSlow` (320ms) + 3 easings.
   - Reglas de iconografía, estados, layout responsive y
     accesibilidad.

2. **Theme MUI** reescrito (`src/styles/theme.ts`):
   - `palette` con 5 semánticos + `primary` indigo + `secondary`
     violeta.
   - Componentes: `MuiButton` (variants), `MuiOutlinedInput`
     (focus ring), `MuiChip` (semánticos), `MuiAlert`
     (semánticos), `MuiBottomNavigation`, `MuiIconButton`,
     `MuiTooltip`, `MuiCircularProgress`, `MuiLink`.
   - `designTokens` exportado para uso fuera del theme.

3. **Primitives UI** (`src/components/common/`):
   - `<Section>`: surface estándar con eyebrow + título +
     descripción + acciones. Tres densidades.
   - `<PageHeader>`: cabecera de página h1 + descripción +
     acciones responsive.
   - `<IconBadge>`: contenedor de icono con 6 tonos y 3 tamaños.
   - `<FeatureItem>` + `<FeatureGrid>`: listas de features.
   - `<EmptyState>` rediseñado con icono + título + acción.
   - `<ErrorState>`: alert + retry.
   - `<LoadingState>`: spinner inline con label accesible.
   - `<Skeleton>`: bloque animado con gradiente.
   - `<CopyButton>`: feedback visual "Copied" con color `success`.
   - `<LanguageSwitcher>`: pill compacto con icono.
   - `<Section>` / `<PageHeader>` / `<IconBadge>` tienen tests.

4. **Layout** refinado:
   - `AppHeader`: brand mark indigo→violeta + nav pill en
     escritorio, "Login" y "Signup" en escritorio y móvil.
   - `MobileNav`: corners top rounded, border sutil, fondo con
     blur.
   - `PageContainer`: tres densidades (`tight`, `default`,
     `hero`); padding inferior reservado para `MobileNav`.

5. **Páginas rediseñadas** (sin cambiar la lógica):
   - `HomeContent`: hero con gradiente y palabra destacada,
     features 3-col, workflow 3-step, promise 3 bullets, CTA
     final con gradiente.
   - `GeneratorContent`: layout 2-col en `md+` (Photos + Form |
     Análisis + Listing). Selectors agrupados en la cabecera
     del bloque de Listing. Botones con icono + spinner.
     Empty states específicos ("No analysis yet", "No listing
     yet").
   - `DraftsContent`: empty state con CTA de nuevo listing.
   - `DraftDetailContent`: estado "not found" con icono y
     botón de vuelta.
   - `AccountContent`: 3 secciones (Perfil, Plan, Sesión) con
     IconBadge por sección, copy explicando que auth llega
     pronto.
   - `PlanContent`: 2 pricing cards (Free / Pro) con Pro
     destacado, gradiente, sombra, check icon por feature.
   - `LoginContent` / `SignupContent`: form con Google
     (deshabilitado, placeholder), divider "or", email +
     password, copy legal. Pantalla "coming soon" tras submit.
     Componente compartido `AuthForm`.

6. **Subcomponentes del generator** refinados:
   - `ImageUploader`: drop zone con focus ring, hover state,
     click-anywhere.
   - `ImageGallery`: hover muestra acciones, foco visible,
     contador de posición `#1`, fondo blur sobre la imagen.
   - `ProductForm`: grid 2-col en `sm+`, helper text suave.
   - `DetectedProductEditor`: chips con botón "Add" en
     `InputAdornment`.
   - `ListingPreview`: `LinearProgress` con ratio, spinner
     pequeño en el botón de regenerate del campo afectado.
   - `WarningsPanel`: bloques con badge de cuenta, icono
     semántico por bullet.

7. **i18n** ampliado:
   - Nuevos namespaces: `home`, `drafts`, `draftDetail`,
     `account`, `plan`, `auth`.
   - `common.*` añade `back`, `next`, `seeAll`.
   - `generator.*` reordenado: `eyebrow` + `description` por
     sección, `*Title` y `*Description` pareados.
   - 3 locales (`ja`, `en`, `es`) cubriendo todas las claves.

8. **Accesibilidad**:
   - `prefers-reduced-motion: reduce` desactiva animaciones.
   - `aria-hidden` en todos los iconos decorativos.
   - `role="status"` y `aria-live` en loading.
   - `role="alert"` en errores.
   - Focus ring global en `globals.css` + ring temático en
     inputs.
   - Contraste AA verificado en la paleta (17.5:1 texto
     primario, 7.0:1 secundario).

### Comprobaciones al cierre

- `pnpm lint` — 0 errores, 0 warnings.
- `pnpm typecheck` — 0 errores.
- `pnpm test` — 17 files, **71 tests** (3 nuevos para
  `Section`, `PageHeader`, `IconBadge`), 0 fallos.
- `pnpm build` — 13 rutas, 0 errores.
- 0 cambios en `src/server/**`, `src/lib/api/**`,
  `src/schemas/**`, `src/features/**` (la lógica de negocio
  no se tocó).
- 0 secretos en el repositorio.

### Decisiones nuevas (D-034..D-040)

- D-034: Design System propio con tokens centralizados.
- D-035: Primitives UI reutilizables.
- D-036: Identidad indigo + neutros cool, sin rojo Mercari.
- D-037: Mobile-first reorganizado, no escritorio reducido.
- D-038: Estados y microinteracciones estandarizados.
- D-039: i18n con namespaces por página.
- D-040: Landing y CTA final con composición premium.

---

## 12. Resumen de la Fase 3 — IA real + benchmark (en curso)

### H3.0 — Esqueleto sin red (entregado, sin benchmarks)

#### Objetivo

Dejar la estructura de los providers reales lista y
verificable **sin gastar créditos de API**. Las llamadas a
red se difieren a H3.1 (benchmark) y H3.3 (endurecimiento).

#### Entregables

1. **Prompts en japonés** (`src/server/ai/prompts/`):
   - `analyze.ja.ts` — Etapa A. Recibe imágenes + formulario;
     produce `detectedProduct` + `confidence` + `warnings` +
     `missingInformation` + `recommendedPhotos`.
   - `generate.ja.ts` — Etapa B. Recibe análisis confirmado
     + `style` + `language` + perfil; produce listing con
     `title` / `description` / `keywords` respetando
     `maxTitleChars` / `maxDescriptionChars` / `maxKeywords`
     del `MarketplaceProfile` (D-022, D-030).
   - `regenerate.ja.ts` — Re-generación parcial. El
     `target` (`title` | `description` | `keywords` | `all`)
     se inyecta en el prompt para que el modelo no toque el
     resto (D-033).
   - `translate.ts` — Traducción a 8 idiomas
     (`ja`, `en`, `zh-CN`, `zh-TW`, `ko`, `es`, `pt`, `vi`).
   - `types.ts` — `ChatPrompt { system, user }` compartido.
   - `index.ts` — barrel.
   - Todos los prompts exigen "AIは真贋を判定できません" en
     `warnings`/`description` (D-017).

2. **`parseAndValidate.ts`** con Zod + 1 retry de reparación:
   - Coacciona strings a JSON (tolerante a ` ```json ` y
     prosa alrededor).
   - Valida con el esquema; si falla, invoca `repair(raw)`
     una vez y re-valida.
   - Error tipado `ParseAndValidateError` con
     `stage: "parse" | "validate" | "repair"` y `issues`
     estructurados.
   - 11 tests (parseo de objeto, string, Markdown, prosa;
     retry exitoso; retry fallido; repair que lanza).

3. **`src/lib/utils/cost.ts`** con `estimateCost()`:
   - Tabla `MODEL_RATES` por `<provider>:<model>`.
   - USD/JPY por defecto 155; configurable por llamada.
   - Devuelve `{ inputTokens, outputTokens, costUsd, costJpy }`.
   - **Importante**: ningún id de modelo está en código de
     aplicación. Los ids viven en `.env.local` (D-002,
     D-025).
   - 8 tests (rateKey, getModelRate, costes Gemini /
     OpenRouter, modelo desconocido → 0 con warning, custom
     FX, validaciones de signo y NaN/Infinity).

4. **Stubs tipados de providers**:
   - `GeminiProvider`: constructor lee `GEMINI_MODEL`,
     **falla explícitamente** si está vacío. Métodos
     (`analyzeImages`, `generateListing`, `regenerateListing`,
     `translateListing`) lanzan `Error("not yet implemented
     (H3.0 stub)")`.
   - `OpenRouterProvider`: análogo, lee `OPENROUTER_MODEL`.
   - `AIProvider` ahora expone `readonly model: string`
     además de `name`. `MockProvider.model = "mock-deterministic-v1"`.
   - `providerFactory.ts` ampliado con `getAIFallbackProvider()`
     que aplica D-041: si el proveedor de fallback coincide
     con la familia del primario (`openrouter` o `gemini`)
     y `AI_FALLBACK_MODEL` está vacío, reusa
     `OPENROUTER_MODEL` / `GEMINI_MODEL` con `console.warn`
     en dev.

5. **ESLint**: regla `@typescript-eslint/no-unused-vars`
   configurada con `argsIgnorePattern: "^_"` y
   `varsIgnorePattern: "^_"`. Evita warnings en stubs.

6. **Decisión nueva (D-041)**: `AI_FALLBACK_MODEL` reusado
   del primario cuando el proveedor coincide.

#### Comprobaciones al cierre de H3.0

- `pnpm lint` — 0 errores, 0 warnings.
- `pnpm typecheck` — 0 errores.
- `pnpm test` — **19 files, 93 tests** (+2 files, +22 tests
  sobre H3.0: `cost.test.ts` y `parseAndValidate.test.ts`).
- `pnpm build` — 13 rutas, 0 errores.
- 0 secretos en el repositorio.
- 0 llamadas a la red durante el cierre (todos los providers
  reales son stubs).

#### Lo que **no** se hizo en H3.0 (queda para H3.1 / H3.3)

- ❌ Llamadas reales a Gemini API.
- ❌ Llamadas reales a OpenRouter API.
- ❌ `AbortController` + retry exponencial (H3.3).
- ❌ Cache in-flight de idempotency (H3.3).
- ❌ Benchmark reproducible (`scripts/ai-benchmark/`).
- ❌ `docs/benchmarks/ai-cost.md` (resultado del benchmark).
- ❌ D-027 (decisión del modelo por defecto) — depende del
  benchmark.
- ❌ `app/api/ai/translate/route.ts` — H3.3.
- ❌ `ai_usage_logs` — depende de Supabase (Fase 4).

### H3.1 — Benchmark reproducible (pendiente de aprobación)

Antes de implementar las llamadas reales, necesito correr el
benchmark con las claves que ya tienes en `.env.local`.
**No lo lanzo sin tu visto bueno**.

El plan que te presenté cubre:

1. `scripts/ai-benchmark/` con CLI reproducible.
2. Fixtures de 1, 3, 5, 8 imágenes.
3. Iteración proveedor × modelo × N → Etapa A + Etapa B.
4. Métricas: `latency_ms`, `input_tokens_est`,
   `output_tokens_est`, `cost_estimate_jpy`, `zod_valid_rate`.
5. Salida a `docs/benchmarks/ai-cost.md` con tabla Markdown.
6. Candidatos (solo en el script, nunca en código de app):
   - Gemini: `gemini-2.5-flash`, `gemini-2.5-pro`,
     `gemini-1.5-flash`, `gemini-1.5-pro`.
   - OpenRouter: `anthropic/claude-3-5-sonnet-20241022`,
     `anthropic/claude-3-5-haiku-20241022`,
     `openai/gpt-4o-mini`.

### Riesgos pendientes al cierre de H3.0

- **Id `claude-sonnet-4.6`**: pendiente de validar con una
  llamada mínima en H3.1. Si OpenRouter lo rechaza,
  necesitaremos un id canónico (`claude-3-5-sonnet-…`,
  `claude-sonnet-4-5-…`, etc.).
- **Doble fuente de verdad de costes**: la tabla
  `MODEL_RATES` es orientativa hasta que el benchmark la
  reemplace con datos reales.
- **Sin `ai_usage_logs` aún**: las llamadas de H3.1 se
  loguean a stdout/archivo; la persistencia real llega en
  Fase 4.

---

## 🟡 Inicio de la Fase 3.5 — Product Experience & Interactive Landing (2026-08-01)

**H3.5-A — Propuesta (entregada, pendiente de aprobación).**

Resumen:

- Documento completo en `docs/H3.5/H3.5-A_proposal.md`. Cubre
  propuesta visual, estructura, tokens, wireframes de las 8
  secciones de la nueva landing + demo animado de 8 pasos,
  wireframes de la nueva `商品情報` con sets de preguntas por
  categoría, y diseño (no implementación) de AI Cover Designer.
- **No se ha programado nada de H3.5-B / C / D todavía.** H3.5-A
  es solo propuesta + lista explícita de archivos a modificar.
- `Supabase` sigue desactivado. `GeminiProvider`,
  `OpenRouterProvider`, `runWithFallback`, schemas y API routes
  permanecen intactos.
- Se ha actualizado `ROADMAP.md` (nueva fila en la tabla de
  fases + bloque "Fase 3.5" tras la Fase 3).

Verificación baseline (sin cambios de código, los 4 comandos
estaban verdes antes y siguen verdes):

| Comando | Resultado |
|---|---|
| `pnpm lint` | 0 errores, 0 warnings |
| `pnpm typecheck` | 0 errores |
| `pnpm test` | 20 files, 110 tests, 0 fallos |
| `pnpm build` | 13 rutas, 0 errores |

**Estado de la fase 3.5:**

| Hito | Estado | Próximo paso |
|---|---|---|
| H3.5-A — Propuesta | ✅ Entregada (2026-08-01) | Aprobada |
| H3.5-B — Nueva landing | ✅ Entregada (2026-08-01) | Stop para revisión visual |
| H3.5-C — `商品情報` interactivo | ⏳ Pendiente | Stop tras implementar para prueba funcional |
| H3.5-D — AI Cover Designer (diseño) | ⏳ Pendiente | Stop tras docs + D-047 |

**Próximo paso (bloqueado por tu OK tras revisar el visual):**
arrancar H3.5-C con la sección `商品情報` interactiva.

### Resumen de H3.5-B (entregada 2026-08-01)

- **Tokens nuevos en `theme.ts`** (hero only, D-047):
  - Paleta `night.900/800/700/600`.
  - `glow.{indigo,violet,cyan,lavender}` (rgba strings).
  - `shadow.heroGlow`, `shadow.heroInset`, `shadow.floating`.
  - `motion.durationCycle` (2400 ms), `motion.durationStep`
    (360 ms), `motion.easingDemo`.
  - `radiusHero` (28), `radiusPanel` (18).
  - Documentado en `DESIGN_SYSTEM.md` §9 "Hero nocturno".
- **Componentes nuevos en `src/components/landing/`:**
  - `Hero/HeroSection.tsx` — split 2-col con CTAs y beneficios.
  - `Hero/HeroBackground.tsx` — gradiente night, blobs glow,
    wireframe SVG, cuadrícula punteada, ruido procedural, todo
    `aria-hidden`.
  - `Hero/HeroDemo.tsx` — panel blanco con 8 pasos, ciclo de
    2400 ms, `prefers-reduced-motion: reduce` lo congela en
    paso 1.
  - `Hero/HeroDemoStep.tsx` — render de cada paso
    (photo/analyzing/brand/model/condition/title/description/ready).
  - `Hero/HeroBenefits.tsx` — 3 beneficios compactos.
  - `parts/SectionEyebrow.tsx` — eyebrow con tono `light` /
    `dark`.
  - `parts/ScrollAnchorLink.tsx` — CTA secundario que hace
    scroll suave a `#demo` (respeta reduced-motion).
  - `sections/HowItWorksSection.tsx`.
  - `sections/VisualDemoSection.tsx` (id="demo", target del
    CTA secundario del hero).
  - `sections/CategoriesSection.tsx` (6 categorías, 1/2/3 cols).
  - `sections/BeforeAfterSection.tsx` (2 cols).
  - `sections/AdvantagesSection.tsx` (4 cards).
  - `sections/LanguagesSection.tsx` (8 chips con flag).
  - `sections/CoverDesignerTeaser.tsx` (Próximamente, mockup
    CSS-only).
  - `sections/FinalCtaSection.tsx` (gradiente indigo→violet).
- **`src/lib/landing/heroDemoScript.ts`** — `HERO_DEMO_SEQUENCE`
  con los 8 pasos hard-coded; el demo **no** llama a la API.
- **`HomeContent.tsx`** reescrito para orquestar las 9 secciones
  en orden.
- **i18n:** nuevo namespace `landing.*` (~40 claves) en `ja`,
  `en`, `es`. El namespace `home.*` se conserva para los
  apartados que ya existían (categories, before/after,
  advantages, final CTA).
- **Tests nuevos** (3 archivos):
  - `HeroBenefits.test.tsx` (1 test).
  - `HeroDemoStep.test.tsx` (3 tests).
  - `SectionEyebrow.test.tsx` (3 tests).
- **Verificación:**
  | Comando | Resultado |
  |---|---|
  | `pnpm lint` | 0 errores, 0 warnings |
  | `pnpm typecheck` | 0 errores |
  | `pnpm test` | 23 files, **117 tests**, 0 fallos |
  | `pnpm build` | 13 rutas, 0 errores |
- **0 cambios** en `GeminiProvider`, `OpenRouterProvider`,
  `runWithFallback`, schemas, API routes o dependencias.
  `Supabase` sigue desactivado. Lighthouse contra el build
  queda como tarea del usuario (auditoría visual y de
  rendimiento se solicita a la persona revisora).

