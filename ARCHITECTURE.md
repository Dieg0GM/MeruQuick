# MeruQuick — Arquitectura técnica

> Documento vivo. Describe la arquitectura prevista para el MVP. Cualquier
> cambio estructural debe reflejarse aquí y en `DECISIONS.md`.

## Principios

1. **Monolito Next.js.** Un único proyecto, un único proceso. No hay
   microservicios, colas ni workers en el MVP.
2. **Capas separadas, dependencias hacia el centro.**
   - `ui` (componentes React) → `features` → `server` → `external`.
3. **Servidor es la fuente de verdad.** Toda llamada a IA, base de datos
   o storage pasa por código servidor. El cliente nunca ve claves.
4. **Validación en cada frontera.** Zod valida: entrada de usuario,
   respuesta de IA, payloads de Storage.
5. **Coste consciente.** Compresión en cliente, cuota diaria, caché del
   análisis, re-generación barata.
6. **Probable y observable.** Cada acción crítica tiene al menos un
   test. Cada llamada a IA se registra con su `cost_estimate_jpy`.
7. **Privacidad primero.** Anonymous Auth para invitados, sin
   fingerprint, sin rastreo entre sesiones, RLS desde el día 1.

---

## Vista de capas

```
┌──────────────────────────────────────────────────────────────────┐
│  ui/  (React + MUI, App Router)                                  │
│   - Páginas y componentes                                        │
│   - Estado local con React Hook Form + React state               │
│   - Sin acceso directo a DB ni a proveedores externos            │
│   - Cliente de Supabase (anon) para Auth y Storage directo       │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  features/  (casos de uso)                                       │
│   - createListing, analyzeProduct, generateListing,              │
│     regenerateTitle, regenerateDescription, translateListing,    │
│     manageDrafts                                                 │
│   - Orquesta UI ↔ server ↔ ai                                    │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  server/  (acceso a datos, IA, auth, storage)                    │
│   - repositories/  (Supabase: CRUD tipado)                       │
│   - ai/           (AIProvider, Gemini, OpenRouter, Mock)         │
│   - auth/         (helpers Supabase Auth)                        │
│   - storage/      (generadores de signed URLs)                   │
│   - ratelimit/    (token bucket por IP y por user)               │
│   - marketplaces/ (perfiles por marketplace)                     │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  external/  (clientes SDK)                                       │
│   - @supabase/supabase-js (anon para cliente, service_role        │
│     solo en servidor)                                            │
│   - fetch nativo para IA (no SDK acoplado a proveedor)           │
└──────────────────────────────────────────────────────────────────┘
```

## Estructura de carpetas

> Esta estructura se materializa en la Fase 1. Aquí se documenta para
> que la fase de implementación no improvise.

```
meruquick/
├── README.md
├── ARCHITECTURE.md
├── ROADMAP.md
├── HANDOFF.md
├── DECISIONS.md
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── next.config.mjs
├── eslint.config.mjs
├── .prettierrc
├── vitest.config.ts
├── docs/
│   ├── data-model.md
│   ├── phase-plan.md
│   ├── benchmarks/
│   │   └── ai-cost.md            # resultados del benchmark (Fase 3)
│   └── schemas/
│       └── ai-response.schema.md
├── scripts/
│   └── ai-benchmark/             # benchmark reproducible (Fase 3)
├── supabase/
│   ├── migrations/
│   │   ├── 0001_init.sql
│   │   ├── 0002_rls_policies.sql
│   │   ├── 0003_storage_bucket.sql
│   │   └── 0004_triggers.sql
│   └── seed.sql
├── public/
│   ├── favicon.ico
│   └── logo.svg
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx                       # landing
    │   ├── (auth)/
    │   │   ├── login/page.tsx
    │   │   └── signup/page.tsx
    │   ├── (app)/
    │   │   ├── layout.tsx                 # shell autenticado
    │   │   ├── generator/page.tsx
    │   │   ├── drafts/page.tsx
    │   │   ├── drafts/[id]/page.tsx
    │   │   ├── account/page.tsx
    │   │   └── plan/page.tsx
    │   └── api/
    │       ├── ai/
    │       │   ├── analyze/route.ts       # Etapa A (recibe storage_paths)
    │       │   ├── generate/route.ts      # Etapa B (recibe analysis_id)
    │       │   ├── regenerate/route.ts    # parcial (título/desc/kw)
    │       │   └── translate/route.ts     # 8 idiomas
    │       ├── drafts/
    │       │   ├── route.ts               # GET, POST
    │       │   └── [id]/route.ts          # GET, PATCH, DELETE
    │       └── usage/
    │           └── route.ts               # GET contador
    ├── components/
    │   ├── layout/
    │   │   ├── AppHeader.tsx
    │   │   ├── MobileNav.tsx
    │   │   └── PageContainer.tsx
    │   ├── generator/
    │   │   ├── ImageUploader.tsx          # valida y sube directo a Storage
    │   │   ├── ImageGallery.tsx
    │   │   ├── ProductForm.tsx
    │   │   ├── ListingPreview.tsx
    │   │   ├── StyleSelector.tsx
    │   │   ├── MarketplaceProfileSelector.tsx
    │   │   ├── LanguageSelector.tsx
    │   │   └── WarningsPanel.tsx
    │   ├── drafts/
    │   │   ├── DraftsTable.tsx
    │   │   └── DraftForm.tsx
    │   └── common/
    │       ├── CopyButton.tsx
    │       ├── EmptyState.tsx
    │       ├── ErrorState.tsx
    │       ├── LoadingState.tsx
    │       └── UsageCounter.tsx
    ├── features/
    │   ├── generator/
    │   │   ├── useImageUpload.ts          # comprime y sube a Storage
    │   │   ├── useAnalyzeFlow.ts
    │   │   ├── useGenerateFlow.ts
    │   │   ├── useRegenerateFlow.ts
    │   │   └── useTranslateFlow.ts
    │   ├── drafts/
    │   │   ├── useDraftsList.ts
    │   │   ├── useDraft.ts
    │   │   └── useDraftMutations.ts
    │   └── auth/
    │       ├── useSession.ts
    │       └── useAnonymousBootstrap.ts   # signInAnonymously si no hay
    ├── lib/
    │   ├── auth/
    │   │   └── providers.ts               # stub LINE
    │   ├── http/
    │   │   ├── client.ts
    │   │   └── errors.ts
    │   ├── images/
    │   │   ├── clientCompress.ts          # resize + encode en navegador
    │   │   └── validate.ts                # mime, size
    │   ├── ratelimit/
    │   │   ├── byIp.ts                    # edge middleware
    │   │   └── byUser.ts                  # server-side
    │   ├── marketplaces/
    │   │   └── profiles.ts                # generic, mercari, ...
    │   ├── i18n/
    │   │   ├── config.ts
    │   │   └── messages/
    │   │       ├── ja.json
    │   │       └── en.json
    │   └── utils/
    │       ├── id.ts
    │       ├── date.ts                    # helpers JST
    │       └── cost.ts                    # estimación de coste
    ├── schemas/
    │   ├── ai-analysis.ts                 # Zod
    │   ├── ai-generation.ts               # Zod
    │   ├── marketplace-profile.ts         # Zod
    │   ├── product.ts
    │   ├── listing.ts
    │   └── usage.ts
    ├── server/
    │   ├── ai/
    │   │   ├── AIProvider.ts              # interfaz
    │   │   ├── GeminiProvider.ts          # lee GEMINI_MODEL
    │   │   ├── OpenRouterProvider.ts      # lee OPENROUTER_MODEL
    │   │   ├── MockProvider.ts
    │   │   ├── providerFactory.ts         # lee AI_PROVIDER
    │   │   ├── prompts/
    │   │   │   ├── analyze.ja.ts
    │   │   │   ├── generate.ja.ts
    │   │   │   ├── regenerate.ja.ts
    │   │   │   └── translate.ts
    │   │   └── parseAndValidate.ts        # Zod + retry
    │   ├── repositories/
    │   │   ├── listingsRepository.ts
    │   │   ├── analysesRepository.ts
    │   │   ├── generationsRepository.ts
    │   │   ├── translationsRepository.ts
    │   │   ├── usageRepository.ts
    │   │   └── aiUsageLogsRepository.ts
    │   ├── auth/
    │   │   ├── requireUser.ts
    │   │   └── getSession.ts              # anon o user
    │   ├── storage/
    │   │   ├── signedUrl.ts               # URLs de corta duración
    │   │   └── deleteObjects.ts           # con reintentos
    │   └── usage/
    │       └── canGenerate.ts
    ├── styles/
    │   ├── theme.ts                       # MUI theme
    │   └── globals.css
    ├── types/
    │   ├── supabase.ts                    # tipos generados
    │   └── env.d.ts                       # process.env tipado
    └── test/
        ├── setup.ts
        ├── factories.ts
        └── helpers/
            ├── renderWithProviders.tsx
            └── mockAi.ts
```

## Identidad: una sola, con `auth.uid()`

Todos los visitantes —registrados o anónimos— terminan con una fila en
`auth.users` de Supabase. La distinción entre "guest" y "user" se hace
únicamente en:

- **UI**: ocultar/mostrar historial, prompts de "guarda tu cuenta",
  copy del header.
- **Política de cuota** (ver D-014): idéntica para ambos en el MVP;
  la diferencia es que el anónimo puede "convertirse" en usuario
  preservando el mismo `user_id`.

`signInAnonymously()` se invoca en el cliente la primera vez que se
detecta que no hay sesión. El token JWT resultante se persiste con
`@supabase/supabase-js` (persistSession en localStorage). Cada vez
que el usuario decide registrarse con email o Google, Supabase le
vincula el `user_id` y conserva su trabajo.

## MarketplaceProfile

Reglas por marketplace viven en `src/lib/marketplaces/profiles.ts`,
**no** en el esquema Zod de la IA. Cada perfil define:

- `maxTitleChars`
- `maxDescriptionChars`
- `maxKeywords`
- `styleHints` (cadena libre inyectada al prompt de la Etapa B)
- `prohibitedTerms` (lista bloqueada en validación final)
- `outputLanguageHint` (idioma principal del marketplace)

Perfiles incluidos en el MVP:

- `generic` — límites holgados, japonés neutro.
- `mercari` — `maxTitleChars: 40`, `maxDescriptionChars: 1000`,
  japonés natural de venta, sin claims de autenticidad.

La UI incluye un `MarketplaceProfileSelector`; el valor por defecto
es `generic`. **No** se integra publicación directa con ningún
marketplace en el MVP.

## Flujo de imágenes (crítico)

Las imágenes **nunca** atraviesan una Vercel Function. El flujo es:

```
[Cliente]                                      [Supabase Storage]
   │                                                  │
   │ 1. Usuario selecciona 1-8 fotos                 │
   │ 2. Validación: mime, tamaño ≤ MAX_IMAGE_BYTES   │
   │ 3. Compresión: resize a IMAGE_TARGET_WIDTH,     │
   │    encode JPEG/WebP a IMAGE_COMPRESSION_QUALITY │
   │ 4. Para cada imagen:                            │
   │    supabase.storage.from(BUCKET)                │
   │      .upload(`${user_id}/${listing_id}/${i}`,  ───► guarda en
   │            blob)                                │     bucket privado
   │                                                  │
   │ 5. Devuelve array de storage_paths              │
   │ ◄─────────────────────────────────────────────  │
   │                                                  │
   │ 6. POST /api/ai/analyze                         │
   │    { storage_paths: string[], form: {...},      │
   │      marketplace_profile: "generic" }           │
   │ ──────────────────────► [Servidor]               │
   │                          │                      │
   │                          │ 7. Genera signed URLs│
   │                          │    (10 min)          │
   │                          │ 8. fetch(server-side)│
   │                          │    de cada URL       │
   │                          │ 9. Llama AIProvider  │
   │                          │ ◄──────  IA          │
   │                          │ 10. Valida con Zod   │
   │ ◄── 200 AnalysisResult ──│                      │
```

Reglas:

- El bucket `product-images` es **privado**. Las políticas RLS de
  Storage solo permiten `insert` bajo el prefijo `${auth.uid()}/...`
  y `select` solo al propio usuario o a una Edge Function con
  service_role.
- El servidor nunca expone las signed URLs al cliente de MeruQuick;
  las consume internamente y descarta los bytes tras enviarlos a la
  IA.
- El servidor jamás recibe el binario en una request.

### Límite de payload de Vercel (documentado)

Las Vercel Functions tienen un límite de **4.5 MB** de body en el
plan Hobby (y mismo orden en plan Pro para serverless functions).
Ocho fotos de teléfono (5 MB cada una, JPEG sin comprimir) agotan
ese límite de sobra. Por eso **ningún endpoint recibe binarios**:
solo `storage_paths: string[]` o, en el peor caso, un JSON de
metadatos de unos pocos KB.

## Flujo de datos end-to-end

### Análisis (Etapa A)

```
[Cliente]                [Servidor]                  [IA]              [DB]
  │                          │                        │                 │
  │ 1. POST /api/ai/analyze  │                        │                 │
  │    { storage_paths[],    │                        │                 │
  │      form{},             │                        │                 │
  │      marketplace_profile}│                        │                 │
  │ ───────────────────────► │                        │                 │
  │                          │ 2. requireUser / anon   │                 │
  │                          │ 3. canGenerate()       │                 │
  │                          │ 4. storage.signedUrl() │                 │
  │                          │ 5. fetch(bytes[])      │                 │
  │                          │ 6. AIProvider          │                 │
  │                          │    .analyzeImages()    │                 │
  │                          │ ─────────────────────► │                 │
  │                          │ 7. Zod + retry         │                 │
  │                          │ ◄───────────────────── │                 │
  │                          │ 8. INSERT analyses     │                 │
  │                          │ ───────────────────────────────────────► │
  │                          │ 9. usage_daily +1      │                 │
  │                          │ ───────────────────────────────────────► │
  │                          │ 10. ai_usage_logs      │                 │
  │                          │ ───────────────────────────────────────► │
  │ ◄── 200 AnalysisResult ──│                        │                 │
```

### Edición y generación (Etapa B)

```
[Cliente]                 [Servidor]                [IA]                [DB]
  │                            │                      │                  │
  │ 1. POST /api/ai/generate   │                      │                  │
  │    { analysis_id,          │                      │                  │
  │      style,                │                      │                  │
  │      language,             │                      │                  │
  │      marketplace_profile,  │                      │                  │
  │      corrections{} }       │                      │                  │
  │ ─────────────────────────► │                      │                  │
  │                            │ 2. SELECT analyses   │                  │
  │                            │ ───────────────────► │                  │
  │                            │ 3. Verificar         │                  │
  │                            │    regen counter     │                  │
  │                            │ 4. AIProvider        │                  │
  │                            │    .generateListing()│                  │
  │                            │ ───────────────────► │                  │
  │                            │ 5. Zod validate      │                  │
  │                            │ ◄─────────────────── │                  │
  │                            │ 6. INSERT            │                  │
  │                            │    generations       │                  │
  │                            │ ───────────────────► │                  │
  │                            │ 7. ai_usage_logs     │                  │
  │                            │ ───────────────────► │                  │
  │ ◄── 200 ListingResult ─────│                      │                  │
```

> La Etapa B **no** consume cuota diaria (incluida en la Etapa A).
> Incrementa el contador de re-generaciones si ya existía una
> `generation` previa para ese análisis.

### Regeneración parcial (título / descripción / keywords)

```
[Cliente]                 [Servidor]                [IA]                [DB]
  │                            │                      │                  │
  │ POST /api/ai/regenerate    │                      │                  │
  │ { analysis_id,             │                      │                  │
  │   generation_id,           │                      │                  │
  │   target: "title" |        │                      │                  │
  │           "description" |  │                      │                  │
  │           "keywords",      │                      │                  │
  │   style, language }        │                      │                  │
  │ ─────────────────────────► │                      │                  │
  │                            │ 2. SELECT analysis   │                  │
  │                            │ ───────────────────► │                  │
  │                            │ 3. Verificar         │                  │
  │                            │    regen counter     │                  │
  │                            │    ≤ DAILY_REGEN_    │                  │
  │                            │    LIMIT_PER_LISTING │                  │
  │                            │ 4. AIProvider        │                  │
  │                            │    .regenerate()     │                  │
  │                            │ ───────────────────► │                  │
  │                            │ 5. Zod validate      │                  │
  │                            │ 6. INSERT generation │                  │
  │                            │    (parent_id)       │                  │
  │                            │ ───────────────────► │                  │
  │                            │ 7. listings          │                  │
  │                            │    .regenerations_   │                  │
  │                            │    count +1          │                  │
  │                            │ ───────────────────► │                  │
  │ ◄── 200 ListingResult ─────│                      │                  │
```

### Traducción

```
[Cliente]               [Servidor]                [IA]                [DB]
  │                          │                      │                  │
  │ POST /api/ai/translate    │                      │                  │
  │ { generation_id,          │                      │                  │
  │   target_lang }           │                      │                  │
  │ ───────────────────────► │                      │                  │
  │                          │ 2. SELECT generation │                  │
  │                          │ ───────────────────► │                  │
  │                          │ 3. Verificar límite  │                  │
  │                          │    traducciones/     │                  │
  │                          │    listing/día       │                  │
  │                          │ 4. AIProvider        │                  │
  │                          │    .translate()      │                  │
  │                          │    (sin imágenes)    │                  │
  │                          │ ───────────────────► │                  │
  │                          │ 5. Zod validate      │                  │
  │                          │ 6. INSERT translation│                  │
  │                          │ ───────────────────► │                  │
  │ ◄── 200 TranslationResult │                      │                  │
```

### Guardado de borrador

```
[Cliente]               [Servidor]                [DB]
  │                          │                     │
  │ POST /api/drafts         │                     │
  │ { analysis_id,           │                     │
  │   generation_id?,        │                     │
  │   form_data,             │                     │
  │   marketplace_profile,   │                     │
  │   storage_paths[],       │                     │
  │   language }             │                     │
  │ ───────────────────────► │                     │
  │                          │ BEGIN               │
  │                          │   INSERT listing    │
  │                          │ ──────────────────► │
  │                          │   INSERT listing_   │
  │                          │   images[]          │
  │                          │ ──────────────────► │
  │                          │ COMMIT              │
  │ ◄── 201 Draft ───────────│                     │
```

### Borrado de borrador (con estados, sin atomicidad con Storage)

```
[Cliente]                 [Servidor]                  [Storage]            [DB]
  │                            │                          │                 │
  │ DELETE /api/drafts/[id]    │                          │                 │
  │ ─────────────────────────► │                          │                 │
  │                            │ 2. SELECT listing         │                 │
  │                            │ ────────────────────────► │                 │
  │                            │ 3. Verificar owner        │                 │
  │                            │ 4. UPDATE listings SET    │                 │
  │                            │    status='pending_       │                 │
  │                            │    deletion',             │                 │
  │                            │    deletion_requested_at= │                 │
  │                            │    now()                  │                 │
  │                            │ ────────────────────────► │                 │
  │                            │ 5. Para cada storage_path:│                 │
  │                            │    storage.remove()       │                 │
  │                            │ ────────────────────────►│                 │
  │                            │ 6. Si TODOS los borrados  │                 │
  │                            │    tuvieron éxito →       │                 │
  │                            │    DELETE listing         │                 │
  │                            │ ────────────────────────► │                 │
  │                            │ 7. Si ALGUNO falló →      │                 │
  │                            │    mantiene pending_      │                 │
  │                            │    deletion y registra    │                 │
  │                            │    los paths fallidos     │                 │
  │                            │    (reintento en la       │                 │
  │                            │    siguiente request o    │                 │
  │                            │    en sweep job futuro)   │                 │
  │ ◄── 204 No Content ────────│                          │                 │
```

> El barrido de huérfanos (`status='pending_deletion'` con
> `deletion_requested_at` > 24 h) se documenta en `ROADMAP.md`
> como tarea de mantenimiento fuera del MVP.

## Seguridad

### Frontend
- Validación de formularios con Zod (cliente y servidor).
- Inputs `type="file"` con `accept="image/*"`.
- Cliente de Supabase con la sesión actual (anon key + JWT del
  usuario). Sin claves API de IA en el bundle.
- Sin fingerprint del navegador. Sin cookies de rastreo de
 第三者.

### Backend
- Validación en cada `route.ts` con Zod antes de tocar la DB.
- Rate limiting por IP (Edge Middleware) y por `user_id` (server).
- `requireUser()` y `getSession()` antes de cualquier operación
  sensible. La sesión es siempre Supabase; nunca cookie firmada
  propia.
- Manejo de errores que **nunca** filtra stack traces al cliente en
  producción.
- Logging estructurado; nunca se loguea el contenido de las
  imágenes ni los listings completos.

### Base de datos
- Row Level Security en cada tabla. Una sola columna `user_id` para
  todo; las políticas son uniformes.
- Storage bucket `product-images` con `public = false`; URLs
  firmadas con expiración de 10 min, generadas y consumidas
  server-side.

### Privacidad
- Imágenes asociadas al prefijo `${user_id}/` en Storage; al
  eliminarse el borrador, el barrido limpia los archivos.
- Los `ai_usage_logs` no contienen la imagen ni el listing, solo
  metadatos (proveedor, modelo, duración, tokens estimados, coste
  estimado).
- Las claves API solo en variables de entorno, nunca en código.
- Sin fingerprint. El usuario anónimo puede pedir el borrado de su
  cuenta y de todos sus datos en cualquier momento (endpoint
  `DELETE /api/account`; fuera del MVP estricto, documentado en
  `ROADMAP.md`).

## i18n

- UI: `next-intl` o `next-i18next`. Decisión final en Fase 1; por
  defecto, `next-intl` por su afinidad con App Router.
- Mensajes en `src/lib/i18n/messages/`. MVP con `ja.json` completo y
  `en.json` parcial.
- Locale por defecto: `ja`. Selector en el header con 8 idiomas (los
  mismos que la traducción del listing).

## Observabilidad

- Logs estructurados JSON en servidor.
- Endpoint `/api/health` (ping simple).
- Métricas básicas vía SQL sobre `ai_usage_logs`: generaciones por
  día, distribución proveedor/modelo, p95 de latencia IA, ratio
  fallback. No se monta Grafana en MVP.

## Coste operativo: hipótesis pendiente

> **No** afirmamos una cifra concreta. La estimación operativa se
> difiere a la **Fase 3**, donde se ejecuta un benchmark reproducible
> con 1, 3, 5 y 8 imágenes, en `gemini` y `openrouter`, midiendo
> latencia, tokens y coste. Los resultados se vuelcan en
> `docs/benchmarks/ai-cost.md` (ver D-025).

## Despliegue previsto

- **Frontend/API:** Vercel.
- **DB + Storage + Auth:** Supabase (plan Free al inicio, Pro cuando
  el uso lo exija).
- **Secrets:** variables de entorno en Vercel + Supabase.
- **Dominio:** por definir.
- **CI:** GitHub Actions con `pnpm lint`, `pnpm typecheck`,
  `pnpm test`, `pnpm build`.

## Rendimiento

- Imágenes servidas desde Supabase Storage con
  `Cache-Control: public, max-age=31536000, immutable`.
- Compresión en cliente (`browser-image-compression` o equivalente
  ligero; se evalúa en Fase 1).
- Componentes de UI con `React.memo` solo donde aporte métrica.
- Code splitting por ruta (App Router por defecto).
- Sin librerías pesadas innecesarias.

## Compatibilidad

- Navegadores objetivo: Chrome / Edge / Safari últimas 2 versiones;
  Safari iOS 15+. No se soporta IE.
- Node.js 20 LTS para build y runtime de servidor.
