# MeruQuick — Roadmap

> Visión viva del producto. Lo que entra en el MVP, lo que se deja fuera y
> el orden de construcción.

## Visión

Convertirnos en la herramienta de referencia para vendedores japoneses que
necesitan crear listings profesionales en segundos, sin copiar y pegar
entre traductores y herramientas de IA genéricas. Soporte progresivo a
todos los marketplaces principales de Japón y, después, internacionales.

## Mercado objetivo inicial

- Vendedores frecuentes y revendedores profesionales.
- Pequeñas tiendas de segunda mano.
- Usuarios extranjeros que venden en Japón.
- Personas que necesitan japonés natural para ventas.

## Métrica objetivo inicial

- Aproximadamente **¥20,000/mes** en los primeros meses (validación).
- Coste operativo: **hipótesis pendiente** de benchmark (D-025). No se
  afirma una cifra concreta hasta tener `docs/benchmarks/ai-cost.md`
  poblado en la Fase 3.
- Foco absoluto en: coste operativo bajo, tiempo de desarrollo corto,
  validación rápida con usuarios reales.

---

## MVP — Alcance estricto

El MVP entrega, en este orden:

1. **Webapp** en Next.js con App Router, mobile-first, japonés como UI.
2. **Identidad única** con Supabase Anonymous Auth. Los usuarios
   anónimos y registrados comparten el mismo modelo de datos
   (`user_id`); un anónimo puede "convertirse" preservando sus
   borradores.
3. **Generador** de listings con:
   - 1 a 8 fotos (con preview, reorden, eliminar).
   - Subida **directa** del cliente a Supabase Storage privado; el
     servidor solo recibe `storage_paths: string[]` (D-023).
   - Compresión de imágenes en el cliente (D-010).
   - Formulario opcional de datos del producto.
   - Análisis (Etapa A) → corrección → generación (Etapa B).
   - Re-generación parcial (título, descripción, keywords) con tope.
   - Edición inline de título, descripción, palabras clave.
   - Copia individual al portapapeles.
   - 3 estilos (estándar, profesional, amigable).
   - 2 perfiles de marketplace (`generic`, `mercari`) via
     `MarketplaceProfile` (D-022).
4. **Traducción** del resultado a 8 idiomas (JA, EN, zh-CN, zh-TW, KO,
   ES, PT, VI), con rate limit por `user_id` e IP.
5. **Auth** con Supabase (Anonymous + email + Google). LINE Login
   preparado pero no activado.
6. **Historial de borradores** (CRUD + duplicar) con borrado
   robusto ante fallos de Storage (D-021).
7. **Límite diario** de generaciones: 5 generaciones, 3
   re-generaciones por borrador/día, 10 traducciones por
   borrador/día.
8. **Privacidad y seguridad** desde el inicio: RLS, sin claves en
   cliente, validación con Zod, rate limiting por IP y por
   `user_id`, sin fingerprint invasivo.

---

## Fuera del MVP (no se construye ahora)

Estas funciones se documentan aquí para que no se cuelen en una fase por
inercia. Se re-evaluarán tras validar producto con usuarios reales.

| # | Función                                             | Por qué se difiere                       |
|---|-----------------------------------------------------|------------------------------------------|
| 1 | Publicación automática en Mercari                   | Riesgo legal y de ToS; alto coste.       |
| 2 | Automatización del navegador                        | Igual; frágil.                           |
| 3 | Scraping de Mercari / Yahoo                         | ToS prohibitivo.                         |
| 4 | Búsqueda automática de productos competidores       | Necesita base de listings previa.        |
| 5 | Predicción de precios                               | Sin datos suficientes al inicio.         |
| 6 | Predicción de tiempo de venta                       | Sin datos suficientes al inicio.         |
| 7 | Pagos reales (Stripe / equivalentes)                | Requiere entidad fiscal.                 |
| 8 | Suscripciones reales (planes PRO, etc.)             | Antes hay que validar el free.           |
| 9 | Panel de estadísticas avanzado                      | Después de validar uso real.             |
| 10| Apps móviles nativas (iOS / Android)               | El webapp cubre el caso de uso.          |
| 11| Chatbot general                                     | Distrae del flujo principal.             |
| 12| Generación o edición de imágenes con IA             | Coste alto, valor incierto.              |
| 13| Reconocimiento de autenticidad                       | Legalmente peligroso.                    |
| 14| Integración simultánea con múltiples marketplaces   | Hace el MVP 5x más complejo.             |
| 15| LINE Login                                          | Ya documentado; requiere canal oficial.  |
| 16| Modo oscuro                                         | Estético; añadir tras validar UX.        |
| 17| Colaboración multi-usuario en un mismo borrador     | No solicitado por los usuarios.          |
| 18| Exportar a CSV / hoja de cálculo                    | Bajo valor inmediato.                    |
| 19| Comentarios en listings guardados                   | No necesario.                            |
| 20| API pública                                         | No es B2B todavía.                       |
| 21| Fingerprint del navegador para invitados            | Invasivo, riesgo legal (APPI/GDPR).      |
| 22| CAPTCHA desde el día 1                              | Fricción injustificada sin datos de abuso.|

---

## Tareas de mantenimiento (fuera del MVP estricto)

- **MNT-001** — Barrido diario de `listings.status = 'pending_deletion'`
  y `storage_deletion_failures`. Reintenta borrado en Storage; tras N
  fallos (N=5), marca como `orphan`. Implementable como Vercel Cron
  Job o Supabase Edge Function programada. Documentado en
  `phase-plan.md`.
- **MNT-002** — Re-ejecución periódica del benchmark de Fase 3 para
  detectar cambios de pricing o degradación de latencia.
- **MNT-003** — Limpieza de cuentas anónimas inactivas más allá de N
  días, alineada con requisitos legales de retención.
- **MNT-004** — Endpoint `DELETE /api/account` para que un usuario
  solicite el borrado total de su cuenta y datos (RGPD / APPI).
  Especialmente importante para anónimos que abandonan.

---

## Plan de fases

Las fases se ejecutan de forma **secuencial**, con una parada explícita al
final de cada una para revisar, ejecutar lint/typecheck/tests y actualizar
`HANDOFF.md`. No se comienza una fase hasta cerrar la anterior.

### Estado de fases

| Fase | Estado | Cierre |
|---|---|---|
| 0 — Diseño | ✅ Completada (revisión 1) | Aprobada con correcciones |
| 1 — Base del proyecto | ✅ Completada (revisión 1) | i18n + mobile-first corregidos |
| 2 — Generador local simulado | ✅ Completada | Aprobada |
| 2.5 — UX/UI Refinement | ✅ Completada (aprobada 2026-07-31) | Aprobada |
| 3 — IA real + benchmark + landing premium | ✅ **CERRADA 2026-07-31** (10/10 E2E + Lighthouse OK) | H3.5 deferred a futuro |
| 3.5 — Product Experience & Interactive Landing | 🟡 **H3.5-A/B entregadas; H3.5-C Step 2 funcional y endurecido**. Step 3 / D pendientes | H3.5-C: autocomplete, conditionDetail, sesión por pestaña y diagnóstico robusto cerrados 2026-08-03 |
| 4 — Supabase | ⏳ Pendiente | — |
| 5 — Límites y traducción | ⏳ Pendiente | — |
| 6 — Endurecimiento | ⏳ Pendiente | — |

### ✅ Fase 0 — Diseño (cerrada, revisión 1)
- Evaluación técnica.
- Arquitectura, modelo de datos, esquema de IA, variables de entorno.
- Documentación inicial.
- Revisión 1: correcciones del stakeholder aplicadas (Anonymous Auth,
  sin modelo fijo, sin "transacción" atómica, `MarketplaceProfile`
  desacoplado, etc.).
- **Entregable:** `ARCHITECTURE.md`, `ROADMAP.md`, `HANDOFF.md`,
  `DECISIONS.md`, `docs/data-model.md`, `docs/schemas/ai-response.schema.md`,
  `docs/phase-plan.md`, `.env.example`.

### ✅ Fase 1 — Base del proyecto (cerrada, revisión 1)
- Inicializar Next.js 16 + TypeScript estricto (strict,
  noUncheckedIndexedAccess, noImplicitOverride).
- MUI v9 + `@mui/material-nextjs` (integración App Router) +
  Emotion.
- `LocaleProvider` con deep-merge, persistencia en `localStorage`,
  `<html lang>` sincronizado, fallback a japonés, warning solo
  en desarrollo.
- Diseño mobile-first con breakpoint `md` (900 px): header
  compacto, `MobileNav` fija, CTA a ancho completo, `overflow-x:
  hidden` en html/body.
- Páginas vacías funcionales: `/`, `/generator`, `/login`,
  `/signup`, `/drafts`, `/drafts/[id]`, `/account`, `/plan`.
- `useAnonymousBootstrap` con `signInAnonymously()`.
- `LanguageSwitcher` integrado con el provider.
- Vitest + jsdom + `@testing-library/react`.
- Prettier + ESLint con `eslint-config-prettier`.
- 23 tests iniciales.
- Decisiones nuevas: D-027 (LocaleProvider), D-028 (mobile-first).

### ✅ Fase 2 — Generador local simulado (cerrada, pendiente aprobación)
- Schemas Zod: `product`, `ai-analysis`, `ai-generation`,
  `marketplace-profile` con tests.
- `MarketplaceProfile` (`generic`, `mercari`) con registry, fallback
  y type guard.
- Validación de imágenes (mime, tamaño, conteo).
- Compresión de imágenes en cliente con `browser-image-compression`
  (WebP, 1600 px, 80 %).
- `AIProvider` (interfaz) + `MockProvider` determinista +
  `providerFactory`.
- 3 Route Handlers: `POST /api/ai/analyze`, `POST /api/ai/generate`,
  `POST /api/ai/regenerate` con validación Zod de entrada y salida.
- Hooks: `useAnalyzeFlow`, `useGenerateFlow`, `useRegenerateFlow`.
- Componentes: `ImageUploader`, `ImageGallery`, `ProductForm`,
  `StyleSelector`, `MarketplaceProfileSelector`, `LanguageSelector`,
  `DetectedProductEditor`, `ListingPreview`, `WarningsPanel`.
- `GeneratorContent` (orquestador) con persistencia temporal en
  `localStorage` (`PersistedDraft` v1, debounced 400 ms).
- i18n: ~70 claves nuevas (`common` + `generator` + `outputLanguage`)
  en `ja`, `en`, `es`.
- 64 tests totales (14 archivos).
- Decisiones nuevas: D-029 (MockProvider), D-030
  (MarketplaceProfile desacoplado), D-031 (compresión cliente),
  D-032 (persistencia localStorage), D-033 (re-generación
  parcial).

### ✅ Fase 2.5 — UX/UI Refinement (cerrada, pendiente aprobación)
- **NO** modifica lógica de negocio. **NO** conecta IA. **NO**
  cambia arquitectura.
- Design System propio: paleta (gray 0–900, indigo 50–900, violeta,
  semánticos), tipografía, radios, sombras, motion. Documentado en
  `DESIGN_SYSTEM.md`.
- Theme MUI reescrito con tokens centralizados
  (`src/styles/theme.ts`).
- Primitives UI nuevos: `Section`, `PageHeader`, `IconBadge`,
  `FeatureItem` + `FeatureGrid`, `EmptyState` (refinado),
  `ErrorState` (refinado), `LoadingState` (refinado), `Skeleton`,
  `CopyButton` (refinado), `LanguageSwitcher` (refinado).
- Layout: `AppHeader` con brand mark y nav pill, `MobileNav`
  modernizada, `PageContainer` con tres densidades.
- Páginas rediseñadas: Landing con hero / features / workflow /
  promise / CTA; Generator con 2 columnas en `md+`; Drafts, Account,
  Plan, Login, Signup con composición y personalidad.
- i18n: nuevos namespaces `home`, `drafts`, `draftDetail`,
  `account`, `plan`, `auth`. 3 locales (`ja`, `en`, `es`)
  cubriendo todas las claves.
- 71 tests totales (17 archivos, +3 nuevos para primitives).
- Decisiones nuevas: D-034 (Design System), D-035 (Primitives),
  D-036 (identidad indigo), D-037 (mobile-first reorganizado),
  D-038 (estados y microinteracciones), D-039 (i18n por página),
  D-040 (landing premium).

### ✅ Fase 3 — IA real + benchmark + landing premium (CERRADA 2026-07-31)
- ✅ **Benchmark obligatorio** con 1, 3, 5 y 8 imágenes,
  ambos proveedores, ≥2 modelos por proveedor. Resultado en
  `docs/benchmarks/ai-cost.md` (3 runs ejecutados:
  2026-07-31).
- ✅ **Decisión del modelo por defecto** (D-042,
  2026-07-31): primario `gemini-flash-latest` (Gemini
  directo), fallback `google/gemma-4-26b-a4b-it:free`
  (OpenRouter, gratuito).
- ✅ `GeminiProvider` + `OpenRouterProvider` con llamadas
  reales y `parseAndValidate`.
- ✅ Validación Zod de la respuesta cruda con reintento de
  reparación (`parseAndValidate.ts`, 11 tests).
- ✅ **Validación E2E end-to-end** con 10/10 tests
  satisfactorios. Ver `docs/Phase3_Final_Report.md`:
  - 5 categorías (electronics, clothing, toys, books,
    accessories).
  - Coste total: ¥4.43 (≈ $0.029 USD) para 10
    publicaciones completas.
  - Latencia media: 17.7 s por publicación.
  - Zod válido siempre; japonés natural siempre; disclaimer
    `AIは真贋を判定できません` siempre.
  - Límites de `MarketplaceProfile` respetados en todos
    los tests.
- ✅ **H3.3: Fallback automático PRIMARY → FALLBACK** con
  `runWithFallback`, 16 tests, test E2E real validado
  (`AI_FORCE_PRIMARY_FAIL=1`). Logueo estructurado vía
  `[ai-fallback]`. 2 fallbacks espontáneos observados
  durante la validación normal (test 3 y test 7) sin que
  el usuario viera error.
- ✅ **H3.4: Landing premium** con `framer-motion@12.43.0`,
  6 imágenes WebP de productos (~21 KB total) y 6 secciones
  rediseñadas: Hero, Story, Categories, Compare, Advantages,
  FinalCta. Microanimaciones con `prefers-reduced-motion`
  respetado. 35 claves i18n nuevas en `home.*` (3 locales).
- ✅ **Lighthouse (auditoría final)** contra build de
  producción:

  | URL | Form | Perf | A11y | BP | SEO |
  |---|---|---|---|---|---|
  | / | desktop | 100 | 96 | 100 | 100 |
  | / | mobile | 91 | 96 | 100 | 100 |
  | /generator | desktop | 100 | 96 | 100 | 100 |
  | /generator | mobile | 90 | 96 | 100 | 100 |

  Todos los objetivos cumplidos (Perf ≥ 90, A11y ≥ 95,
  BP ≥ 95, SEO ≥ 95). Ver `docs/LIGHTHOUSE.md`.
- ⏳ H3.5 (Interactive Product Story / sticky panel
  scroll-driven) deferido. La fricción de tipos con
  `useTransform<number>` de framer-motion v12 se
  resolverá en una iteración futura con un enfoque
  basado en refs.
- ⏳ Re-generación parcial con `target` y tope (H3.3).
- ⏳ Reintentos exponenciales (H3.3, opcional).
- ⏳ `app/api/ai/translate/route.ts` (rate limit en Fase 5).
- ⏳ Logs de uso (`ai_usage_logs`, depende de Supabase en
  Fase 4).

### 🟡 Fase 3.5 — Product Experience & Interactive Landing

#### Estado de continuidad — 2026-08-03

- ✅ Step 2 ampliado con `Autocomplete freeSolo`, chips múltiples,
  sugerencias IA/derivadas/comunes, protección de valores manuales
  y detalle de condición enviado a generación.
- ✅ Estado obsoleto corregido: cambiar imágenes o iniciar análisis
  invalida análisis/listing/errores anteriores; un fallo conserva
  imágenes y datos manuales, pero no el producto previo.
- ✅ Draft activo por pestaña en `sessionStorage`; clave antigua de
  `localStorage` conservada como recuperación explícita.
- ✅ Acción `新しい商品を作成` responsive.
- ✅ Diagnóstico de IA endurecido: ambos errores del fallback,
  paths Zod y preview sanitizado quedan disponibles.
- ✅ Validación localizada: 43/43 tests, lint sin errores y
  typecheck sin errores. Cero llamadas reales de IA.
- ⏳ No se normalizan todavía respuestas inválidas. Esperar un
  fixture real capturado por el logging nuevo.
- ⏭ Próximo bloque: plantillas de descripción; prueba única Free y
  acceso completo Standard; expansión visual de Step 3; mejor
  edición de título/descripción/keywords; reutilización del análisis
  para ahorrar tokens.

- ✅ **H3.5-A — Propuesta (entregada 2026-08-01).** Documento
  completo en `docs/H3.5/H3.5-A_proposal.md`. Cubre:
  - Principios visuales y referencias (GuestlistOnline / Framer,
    sin copia; identidad MeruQuick mantenida).
  - Nueva arquitectura de rutas (`/` comercial, `/generator`
    herramienta, `/cover` placeholder).
  - Tokens nuevos (paleta `night.*`, `panel.*`, `glow.*`,
    `shadow.heroGlow`, motion del demo, `radius.hero/panel`).
  - Wireframes ASCII de las 8 secciones de la nueva landing y
    del hero demo animado de 8 pasos.
  - Wireframes de la nueva `商品情報` (AIが読み取った情報 /
    確認が必要な情報, estados ✓ / ? / ✎, contador 出品精度).
  - Sets de preguntas por categoría (smartphone, fashion, books,
    resto = `generic`).
  - Diseño (no implementación) de AI Cover Designer: contrato de
    datos, wireframe, 3 estilos, render local Canvas/SVG.
  - Lista explícita de archivos a crear / modificar por entrega.
  - Plan de implementación H3.5-B → C → D con stops.
  - 0 cambios en `GeminiProvider`, `OpenRouterProvider`, schemas
    o API routes. 0 dependencias nuevas.
- ✅ **H3.5-B — Nueva landing (entregada 2026-08-01).** Tokens
  nocturnos en `theme.ts` + sección "Hero nocturno" en
  `DESIGN_SYSTEM.md`. 9 secciones nuevas en
  `src/components/landing/` + hero demo animado de 8 pasos
  (datos hard-coded, sin red, respeta `prefers-reduced-motion`).
  `HomeContent` reescrito. Namespace `landing.*` (~40 claves)
  en 3 locales. 117 tests verdes (3 archivos nuevos). 0
  cambios en providers / schemas / API routes.
- ⏳ **H3.5-C — `商品情報` interactivo** (pendiente de revisión
  visual antes de arrancar). Solo afecta `GeneratorContent` y
  el form, no la lógica IA.
- ⏳ **H3.5-D — AI Cover Designer (diseño + docs)** (pendiente de
  aprobación). No implementa el motor. Añade D-047.

### ⏳ Fase 4 — Supabase
- Esquema SQL con tablas, RLS, índice único, máquina de estados
  de borrado.
- Storage bucket privado con prefijo `${user_id}/`.
- Auth: Anonymous + email + Google; stub LINE.
- Persistencia de borradores (sustituye al localStorage de Fase 2).
- Listado, edición, duplicado y borrado robusto.
- Tests: aislamiento por usuario, flujo de borrado con fallo de
  Storage simulado.

### ⏳ Fase 5 — Límites y traducción
- Contador diario con reset a medianoche JST.
- 5 generaciones, 3 re-gen por borrador/día, 10 traducciones por
  borrador/día.
- Endpoint de traducción a 8 idiomas con rate limit por IP y
  `user_id`.
- Re-generación parcial sin re-analizar.

### ⏳ Fase 6 — Endurecimiento
- Tests de integración del flujo principal (Playwright).
- Auditoría de seguridad: validación, rate limiting, RLS.
- Rendimiento móvil: Lighthouse > 80.
- Accesibilidad: contraste, focus visible, etiquetas ARIA básicas.
- Documentación final: `HANDOFF.md` actualizado, despliegue
  documentado.
- MNT-001..MNT-004 documentados (al menos MNT-001 con
  script reproducible).

---

## Riesgos y mitigaciones

- **Coste de IA descontrolado** → compresión en cliente, 8 imgs
  máx, cuota diaria, re-generación barata, logs con
  `cost_estimate_jpy`. Cifra concreta = benchmark (D-025).
- **Alucinaciones de marca/modelo** → flujo en dos etapas,
  validación con Zod, prompts negativos, `confidence` por campo,
  prohibición de claims de autenticidad.
- **ToS de marketplaces** → no publicamos directamente, todo se
  copia manualmente.
- **Abuso de anónimos** → cuota por `user_id`, rate limit por IP
  y por `user_id`, CAPTCHA diferido (D-026).
- **Privacidad** → imágenes en bucket privado, RLS, sin logs con
  PII, sin fingerprint.
- **Bloqueo por proveedor** → abstracción `AIProvider` y
  fallback opcional.
- **Pérdida de datos en borrado** → máquina de estados con
  `pending_deletion` + `storage_deletion_failures` + barrido
  futuro (D-021, MNT-001).
- **Límite de payload de Vercel** → ningún endpoint recibe
  binarios; el cliente sube directo a Storage (D-023, D-024).
- **Modelo IA no rentable** → benchmark previo a fijar default
  (D-025, D-027).
