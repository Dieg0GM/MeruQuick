# Plan detallado de fases — MeruQuick

> Plan operativo de las fases 1 a 6. Se revisa y ajusta al cierre de
> cada fase. La Fase 0 está completa y se documenta en
> [`HANDOFF.md`](../HANDOFF.md).

## Convenciones de trabajo

- Al cerrar cada fase:
  1. `pnpm lint`
  2. `pnpm typecheck`
  3. `pnpm test`
  4. Corregir todo lo rojo.
  5. Actualizar `HANDOFF.md` con el nuevo estado.
  6. Commit (solo si el usuario lo pide).
  7. **Parada explícita** antes de la siguiente fase.
- Cualquier desviación se anota en `DECISIONS.md`.
- Cualquier función no planificada se discute antes de incluirla.

---

## Fase 1 — Base del proyecto

**Objetivo:** tener un Next.js corriendo, con MUI, navegación y
pantallas vacías funcionales, sin lógica de negocio.

### Tareas
- [ ] `pnpm create next-app` con TypeScript estricto, App Router, ESLint.
- [ ] `pnpm add @mui/material @emotion/react @emotion/styled
  @mui/icons-material`.
- [ ] `pnpm add zod react-hook-form @hookform/resolvers`.
- [ ] `pnpm add next-intl` (i18n).
- [ ] `pnpm add @supabase/supabase-js @supabase/ssr` (cliente y
  helpers para Next.js).
- [ ] `pnpm add browser-image-compression` (compresión cliente).
- [ ] `pnpm add -D vitest @vitest/ui @testing-library/react
  @testing-library/user-event jsdom @types/node`.
- [ ] `pnpm add -D eslint-config-prettier prettier
  eslint-plugin-react eslint-plugin-react-hooks
  eslint-plugin-jsx-a11y`.
- [ ] `tsconfig.json` con `strict`, `noUncheckedIndexedAccess`,
  `noImplicitOverride`, `exactOptionalPropertyTypes`.
- [ ] `src/styles/theme.ts` con tokens MUI.
- [ ] `src/components/layout/AppHeader.tsx`, `MobileNav.tsx`,
  `PageContainer.tsx`.
- [ ] Páginas vacías con `<EmptyState />`: `/`, `/generator`,
  `/login`, `/signup`, `/drafts`, `/drafts/[id]`, `/account`,
  `/plan`.
- [ ] `src/lib/i18n/messages/ja.json` con cadenas de UI.
- [ ] `useAnonymousBootstrap` para `signInAnonymously()` si no
  hay sesión.
- [ ] Vitest setup: `src/test/setup.ts`, primer test de render del
  layout.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` en verde.

### Entregables
- App arranca con `pnpm dev` y muestra cada página.
- Tema MUI coherente, responsive.
- Sesión anónima funcional (verificable en local).
- CI local verde.

---

## Fase 2 — Generador local simulado

**Objetivo:** flujo completo de generador con `MockProvider`, sin
IA real ni Supabase obligatorio, listo para validar UX. La
persistencia se hace en memoria o localStorage; la base de datos
llega en la Fase 4.

### Tareas
- [ ] `src/lib/images/validate.ts` (mime, tamaño).
- [ ] `src/lib/images/clientCompress.ts` (resize + WebP con
  `browser-image-compression`).
- [ ] `src/components/generator/ImageUploader.tsx`: valida,
  comprime, sube **directo a Supabase Storage** desde el cliente
  (en esta fase se puede usar un bucket de dev; el contrato
  `storage_paths: string[]` queda fijo).
- [ ] `src/components/generator/ImageGallery.tsx` con reorden y
  eliminar.
- [ ] `src/components/generator/ProductForm.tsx` con RHF + Zod.
- [ ] `src/components/generator/StyleSelector.tsx`,
  `LanguageSelector.tsx`,
  `MarketplaceProfileSelector.tsx` (con `generic` y `mercari`).
- [ ] `src/lib/marketplaces/profiles.ts` con los dos perfiles y
  sus límites.
- [ ] `src/server/ai/MockProvider.ts` con respuestas fijas en
  `AnalyzeResult` y `ListingResult`.
- [ ] `src/server/ai/AIProvider.ts` (interfaz) y
  `providerFactory.ts` (lee `AI_PROVIDER`).
- [ ] `app/api/ai/analyze/route.ts` y
  `app/api/ai/generate/route.ts` — **reciben `storage_paths: string[]`**
  y, si necesitan bytes, los descargan internamente con
  `signedUrl` + `fetch` server-side.
- [ ] `app/api/ai/regenerate/route.ts` con `target: "title" |
  "description" | "keywords" | "all"`.
- [ ] `src/components/generator/ListingPreview.tsx` con botones
  copiar, regenerar título, regenerar descripción.
- [ ] `src/components/common/CopyButton.tsx`.
- [ ] Persistencia de borradores en esta fase: localStorage
  (la versión con Supabase llega en Fase 4). Las claves de
  Storage se guardan en metadata local.
- [ ] Tests: validación Zod, MockProvider, copy, regenerate,
  selector de perfil.

### Entregables
- Usuario sube fotos, completa formulario, recibe respuesta
  simulada, edita, copia, regenera, cambia estilo y perfil de
  marketplace.
- Sin base de datos todavía.

---

## Fase 3 — IA real + benchmark

**Objetivo:** integrar Gemini y OpenRouter con flujo de dos
etapas, validación Zod, manejo de errores, y medir
**costes y latencia reales** con 1, 3, 5 y 8 imágenes.

### Tareas previas: benchmark (antes de fijar el modelo por defecto)

- [ ] Crear `scripts/ai-benchmark/` con un script reproducible
  que:
  - Carga N imágenes de prueba (1, 3, 5, 8) por producto.
  - Llama a la Etapa A y a la Etapa B para cada combinación
    (proveedor × modelo × N).
  - Mide: latencia total, latencia primer token (si aplica),
    `input_tokens_est`, `output_tokens_est`, `cost_estimate_jpy`,
    tasa de validación Zod exitosa sin retry.
  - Vuelca resultados en `docs/benchmarks/ai-cost.md`.
- [ ] Probar al menos dos modelos por proveedor (los candidatos
  se nombran solo en el script, nunca en código de aplicación).
- [ ] Decidir el modelo por defecto de cada proveedor y
  documentarlo en `DECISIONS.md` como **D-027**. Hasta entonces
  `GEMINI_MODEL` y `OPENROUTER_MODEL` quedan vacíos en
  `.env.example` (ver D-002, D-025).

### Tareas de integración

- [ ] `src/server/ai/GeminiProvider.ts` con `analyzeImages`,
  `generateListing`, `regenerate`, `translate`. Lee
  `GEMINI_MODEL` del entorno; falla explícitamente si está
  vacío.
- [ ] `src/server/ai/OpenRouterProvider.ts` análogo, lee
  `OPENROUTER_MODEL`.
- [ ] `src/server/ai/parseAndValidate.ts` con reintento de
  reparación.
- [ ] `src/server/ai/prompts/analyze.ja.ts`, `generate.ja.ts`,
  `regenerate.ja.ts`, `translate.ts`. El prompt de la Etapa B
  recibe el `MarketplaceProfile` y aplica sus límites.
- [ ] `src/lib/utils/cost.ts` con `estimateCostJpy()`.
- [ ] `src/schemas/ai-analysis.ts`, `ai-generation.ts`,
  `marketplace-profile.ts`.
- [ ] Timeouts (`AbortController`) y retries.
- [ ] Fallback opcional: si primario falla, intentar fallback.
- [ ] `app/api/ai/translate/route.ts` con rate limit propio
  (ver Fase 5).
- [ ] Logs de uso (`ai_usage_logs`) vía `service_role`.
- [ ] Tests: contrato de salida, manejo de timeout, schema
  mismatch, fallback.

### Entregables
- Generador funciona con IA real (configurando previamente
  `GEMINI_MODEL` y/u `OPENROUTER_MODEL`).
- `docs/benchmarks/ai-cost.md` con datos de latencia y coste por
  proveedor × modelo × N imágenes.
- D-027 registrado con la decisión de modelo por defecto.
- Costes y latencias observables vía `ai_usage_logs`.

---

## Fase 4 — Supabase

**Objetivo:** persistencia real, auth completo, storage privado,
RLS.

### Tareas
- [ ] Crear proyecto Supabase.
- [ ] `supabase/migrations/0001_init.sql` con todas las tablas
  (incluye `storage_deletion_failures`).
- [ ] `supabase/migrations/0002_rls_policies.sql`.
- [ ] `supabase/migrations/0003_storage_bucket.sql` (bucket
  `product-images` privado, política de escritura
  `${user_id}/*`).
- [ ] `supabase/migrations/0004_triggers.sql` (`updated_at`,
  `profile` al signup).
- [ ] `src/types/supabase.ts` con tipos generados.
- [ ] `src/server/repositories/*.ts` (uno por tabla).
- [ ] `src/lib/auth/providers.ts` con Google + stub LINE.
- [ ] `app/api/drafts/route.ts` y `[id]/route.ts` con
  `requireUser`.
- [ ] `app/(auth)/login/page.tsx` y `signup/page.tsx` con
  Supabase UI y soporte de "anon → user" preservando `user_id`.
- [ ] `app/(app)/drafts/page.tsx` y `drafts/[id]/page.tsx`.
- [ ] `DELETE /api/drafts/[id]` implementa la máquina de
  estados documentada en `ARCHITECTURE.md` y `data-model.md`.
- [ ] Tests: aislamiento por usuario, CRUD, RLS, flujo de
  borrado (incluye el caso "Storage falla").

### Entregables
- Usuarios (registrados o anónimos) pueden guardar, listar,
  editar, duplicar y borrar borradores.
- Aislamiento por usuario verificado con tests.
- Borrado robusto ante fallos de Storage.

---

## Fase 5 — Límites y traducción

**Objetivo:** cuota diaria funcional, traducción a 8 idiomas,
re-generación barata con tope.

### Tareas
- [ ] `src/server/usage/canGenerate.ts` que combina:
  `usage_daily.generations_count` vs `DAILY_LIMIT_USERS`,
  `listings.regenerations_count` vs
  `DAILY_REGEN_LIMIT_PER_LISTING`,
  `listings.translations_today` vs tope en código.
- [ ] `app/api/usage/route.ts` para mostrar contadores.
- [ ] `src/components/common/UsageCounter.tsx`.
- [ ] Reset diario a medianoche JST. Helper en
  `src/lib/utils/date.ts`.
- [ ] Aplicar `canGenerate` en `/api/ai/analyze`,
  `/api/ai/regenerate` y `/api/ai/translate` con límites
  diferenciados:
  - analyze: 5/día (cuenta `generations_count`).
  - regenerate: 3/borrador/día.
  - translate: 10/borrador/día (constante, no en `.env` por
    simplicidad; se mueve a `.env` si los datos lo exigen).
- [ ] `app/api/ai/translate/route.ts` con rate limit por
  `user_id` y por IP, además de la cuota de listing.
- [ ] Selector de idioma con 8 opciones para la traducción.
- [ ] Re-generación parcial **no** re-analiza imágenes.
- [ ] Tests: contadores, reset, bypass al regenerar, abuso de
  traducción.

### Entregables
- 5 generaciones/día, 3 regen/borrador/día, 10
  traducciones/borrador/día.
- Traducción a 8 idiomas funcional.
- Re-generación sin re-análisis confirmada en logs.

---

## Fase 6 — Endurecimiento

**Objetivo:** listo para despliegue en producción temprana.

### Tareas
- [ ] Tests de integración del flujo principal (Playwright).
- [ ] Auditoría de seguridad: validación, rate limiting, RLS,
  headers HTTP.
- [ ] Lighthouse mobile > 80.
- [ ] Accesibilidad: etiquetas ARIA, foco visible, contraste.
- [ ] Manejo de errores user-friendly en todos los flujos.
- [ ] Variables de entorno documentadas y separadas dev/prod.
- [ ] README, HANDOFF, DECISIONS actualizados.
- [ ] Despliegue en Vercel + Supabase (producción).
- [ ] Tarea de mantenimiento `MNT-001` documentada
  (barrido de huérfanos) — implementación opcional, fuera del
  MVP.
- [ ] Sentry o equivalente para errores (opcional, recomendado).
- [ ] Verificar que el benchmark de Fase 3 sigue siendo
  representativo tras 1 mes en producción.

### Entregables
- App desplegada en producción con URL pública.
- Documentación de handoff completa.
- Smoke tests pasando en CI.
- `docs/benchmarks/ai-cost.md` vigente.

---

## Tareas de mantenimiento futuras (no MVP)

- **MNT-001** — Barrido diario de `pending_deletion` y
  `storage_deletion_failures`. Implementable como Vercel
  Cron Job o Supabase Edge Function con schedule.
- **MNT-002** — Re-ejecución periódica del benchmark de Fase 3
  para detectar cambios de pricing o degradación.
- **MNT-003** — Limpieza de cuentas anónimas inactivas más allá
  de N días (alineado con requisitos legales de retención).

---

## Riesgos por fase

| Fase | Riesgo principal                              | Mitigación                                       |
|------|-----------------------------------------------|--------------------------------------------------|
| 1    | Tiempo de setup MUI + Next.js + Supabase SSR  | Plantilla ya definida en ARCHITECTURE             |
| 2    | UX pobre descubierta tarde                    | Pruebas manuales al final de la fase             |
| 3    | Coste/latencia inesperados                    | Benchmark obligatorio antes de fijar modelo      |
| 4    | RLS mal configurada expone datos              | Tests específicos de aislamiento                  |
| 4    | Borrado de archivos huérfanos                 | Máquina de estados + tabla de fallos + barrido   |
| 5    | Reset de cuota con bugs de zona horaria       | Tests con fechas simuladas                       |
| 5    | Abuso de traducción                           | Rate limit por user/IP + tope por listing        |
| 6    | Lighthouse < 80 en mobile                     | Perfil desde la Fase 1; sin librerías pesadas    |
| 6    | Vercel payload limit ignorado                | Ningún endpoint recibe binarios (D-024)          |
