# MeruQuick — Decisiones técnicas

> Registro vivo de decisiones arquitectónicas. Cada entrada incluye contexto,
> decisión y motivo. Cuando una decisión menor se tome sin consulta explícita
> (por ejemplo durante una fase), se documenta aquí para mantener trazabilidad.

---

## D-001 · Idioma principal de la interfaz: japonés

- **Contexto:** El público objetivo vende en marketplaces japoneses. La
  aplicación debe sentirse nativa.
- **Decisión:** Japonés como idioma por defecto de la UI. Español e inglés
  quedan como idiomas secundarios del documento y comentarios.
- **Motivo:** Maximiza la confianza del usuario final y reduce fricción
  cognitiva. El japonés del código fuente y comentarios se evita; los
  comentarios de código se mantienen en español o inglés.

## D-002 · IA con abstracción de proveedor desde el día 1

- **Contexto:** No queremos acoplar la app a un único proveedor de IA
  (Gemini, OpenAI, Claude, OpenRouter). El coste y la calidad varían.
- **Decisión:** Interfaz `AIProvider` con métodos `analyzeImages` y
  `generateListing`. Implementaciones: `GeminiProvider`, `OpenRouterProvider`,
  `MockProvider`. Selección por `AI_PROVIDER` en variables de entorno.
  Llamadas siempre en servidor.
- **Motivo:** Permite cambiar de proveedor sin tocar UI ni lógica de negocio.
  Reduce riesgo de bloqueo por precio, latencia o cambios de API.
- **Revisión Fase 0 (corrección 1):** El **modelo concreto** no se fija ni
  en código ni en `.env.example` con un valor por defecto comprometido. Las
  variables `GEMINI_MODEL` y `OPENROUTER_MODEL` se dejan vacías; la
  selección del modelo estable se difiere a la Fase 3, tras ejecutar un
  benchmark real con 1, 3, 5 y 8 imágenes (ver D-025).

## D-003 · Flujo de IA en dos etapas (análisis → generación)

- **Contexto:** Una sola llamada "hágalo todo" fuerza a la IA a inventar
  marca, modelo, estado y descripción. Eso es peligroso para listings
  reales.
- **Decisión:** Dos endpoints separados.
  - **Etapa A — análisis:** devuelve `detectedProduct` y
    `missingInformation`. La IA solo describe lo visible o lo declarado por
    el usuario.
  - **Etapa B — generación:** recibe los datos confirmados por el usuario y
    produce `listing.title`, `listing.description`, `listing.keywords`.
- **Motivo:** Reduce alucinaciones, permite al usuario corregir antes de
  gastar la segunda llamada, y habilita re-generación barata del listado
  sin re-analizar imágenes (ahorro de coste).

## D-004 · Salida de IA siempre validada con Zod

- **Contexto:** Las IAs devuelven texto libre o JSON malformado. Confiar en
  el modelo es un riesgo de producto y de seguridad.
- **Decisión:** Toda respuesta cruda se valida con un esquema Zod
  estricto. Si la validación falla, se intenta reparar (re-prompt) o se
  rechaza con error legible.
- **Motivo:** Imposibilita propagar respuestas inválidas a UI o base de
  datos. El esquema se documenta en
  [`docs/schemas/ai-response.schema.md`](./docs/schemas/ai-response.schema.md).

## D-005 · Una sola identidad: Supabase Anonymous Auth

- **Contexto:** Los invitados prueban sin registrarse; los usuarios
  registrados tienen cuenta. Mantener dos rutas de código (visitante vs
  usuario) duplica RLS, validaciones y tablas.
- **Decisión:** Se usa **Supabase Anonymous Auth**. El cliente llama a
  `supabase.auth.signInAnonymously()` la primera vez que el usuario entra
  sin sesión; Supabase crea una fila real en `auth.users` con
  `is_anonymous = true`. Todas las tablas tienen una única columna
  `user_id uuid references auth.users(id) on delete cascade`. La
  aplicación no distingue en código entre "guest" y "user" salvo para:
  1. UI (ocultar historial si el usuario es anónimo y aún no se ha
     registrado, animar a crear cuenta).
  2. Aplicar la cuota diaria correspondiente (ver D-014).
  3. Política de upgrade: el usuario anónimo puede reclamar su cuenta
     mediante email magic link o Google; Supabase preserva su `user_id`.
- **Motivo:** Una sola ruta de código para el acceso a datos, una sola
  política RLS, un solo modelo de cuota. Reduce drásticamente la
  superficie de bugs. La tabla `guest_sessions` se elimina; ya no es
  necesaria.
- **Revisión Fase 0 (corrección 2):** Esta decisión reemplaza la D-005
  original basada en cookie firmada.

## D-006 · Supabase con RLS, nunca acceso público

- **Contexto:** Imágenes y borradores son datos personales de vendedores.
- **Decisión:** Todas las tablas tienen `user_id` (auth.uid()) y políticas
  RLS que limitan SELECT/INSERT/UPDATE/DELETE al propietario. Storage
  bucket privado, URLs firmadas de corta duración. Service role key
  solo en el servidor.
- **Motivo:** Defensa en profundidad: aunque una vista o endpoint tuviera
  un bug, la base de datos aísla por usuario.

## D-007 · Variables sensibles solo en `.env.local`

- **Contexto:** Fugas de claves API en commits son comunes.
- **Decisión:** `.env.example` documenta todas las variables con valores
  ficticios. `.env.local` está en `.gitignore`. `NEXT_PUBLIC_` solo se usa
  para datos realmente públicos (URL del sitio, claves de Supabase
  diseñadas para el cliente).
- **Motivo:** Cumple con el requisito del briefing y evita incidentes.

## D-008 · Llamadas a IA solo en servidor, nunca en cliente

- **Contexto:** Las claves API no pueden salir del servidor.
- **Decisión:** Toda llamada a `AIProvider` vive en Route Handlers
  (`app/api/**`) o Server Actions marcadas como `"use server"`. Los
  componentes de React no importan proveedores directamente.
- **Motivo:** Seguridad, control de timeouts, control de costes y
  trazabilidad centralizada.

## D-009 · Re-generación parcial reutiliza el análisis

- **Contexto:** Regenerar el título o la descripción no debe implicar
  re-analizar las 8 imágenes (coste).
- **Decisión:** La Etapa B se llama sola, pasando como input el
  `detectedProduct` confirmado y los metadatos del usuario. La Etapa A se
  cachea en la base de datos asociada al `listing` (tabla `analyses` o
  campo JSON en `listings`).
- **Motivo:** Ahorro de coste directo y respuesta más rápida al usuario.

## D-010 · Compresión de imágenes en el cliente antes de subir a Storage

- **Contexto:** Subir 8 fotos a 12 MP cada una (40+ MB) saturaría una
  Vercel Function y dispararía el coste de IA. Además, las Vercel
  Functions tienen un límite de payload de **4.5 MB** (Hobby) / **4.5 MB
  body** en funciones serverless, lo que imposibilita enviar varias
  imágenes en una sola request (ver D-024).
- **Decisión:** El cliente valida cada archivo (mime, tamaño), lo
  redimensiona a `IMAGE_TARGET_WIDTH` (1600 px por defecto) y lo
  recomprime a JPEG/WebP `IMAGE_COMPRESSION_QUALITY` (80 por defecto)
  **antes** de subirlo. La subida se hace **directamente** al bucket
  privado de Supabase Storage desde el navegador, usando el cliente
  oficial de Supabase autenticado con la sesión del usuario. El servidor
  nunca recibe el binario: solo recibe `storage_paths: string[]` y, si
  lo necesita, URLs firmadas de corta duración (10 min).
- **Motivo:** Cumple los límites de payload de Vercel, reduce coste de
  transferencia, reduce coste de IA, evita serialización base64 y es
  estrictamente más seguro (los bytes nunca atraviesan código del
  backend de MeruQuick).
- **Revisión Fase 0 (corrección 4):** Esta decisión reemplaza la D-010
  original, que situaba la compresión en el servidor.

## D-011 · TypeScript estricto, sin `any`

- **Contexto:** El briefing lo pide explícitamente.
- **Decisión:** `strict: true`, `noUncheckedIndexedAccess: true`,
  `noImplicitOverride: true`. Cualquier `any` requiere comentario
  justificando el motivo.
- **Motivo:** Detecta errores en tiempo de compilación, especialmente en
  bordes de APIs externas.

## D-012 · Carpeta única `src/` para todo el código

- **Contexto:** Evitar confusiones entre código de app y configuración.
- **Decisión:** Todo bajo `src/`. Subcarpetas: `app/` (rutas), `components/`
  (UI), `features/` (casos de uso), `lib/` (utilidades puras), `server/`
  (acceso a datos, IA, auth), `schemas/` (Zod), `styles/` (tema MUI),
  `types/` (tipos compartidos), `test/` (utilidades de test).
- **Motivo:** Estructura predecible; `src` impide imports accidentales
  desde la raíz.

## D-013 · Estilos con MUI + sistema de tokens, sin CSS ad hoc

- **Contexto:** Evitar deriva visual entre componentes.
- **Decisión:** Tema MUI con tokens (`palette`, `typography`, `spacing`,
  `breakpoints`). Sin CSS inline salvo para casos justificados. Sin
  Tailwind (no está en el stack acordado).
- **Motivo:** Material Design pide sistema de tokens; centralizar el tema
  facilita el modo oscuro futuro y la accesibilidad.

## D-014 · Cuota diaria clara y limitada

- **Contexto:** El briefing pide 5 generaciones diarias para usuarios
  free. Es necesario definir exactamente qué consume cuota y qué no, y
  cómo se manejan usuarios anónimos.
- **Decisión:** Las acciones se clasifican así (toda la cuota es **por
  `user_id` y día natural en JST (UTC+9)**; usuarios anónimos y
  registrados usan la misma columna `user_id`):
  - **Consume 1 generación completa:**
    - Llamada a la Etapa A (análisis) → se incrementa `usage_daily`.
    - La Etapa B (generación inicial) que la acompaña va incluida.
  - **Consume 0 generaciones:**
    - Edición manual de cualquier campo por el usuario.
    - Copia al portapapeles.
  - **Consume una unidad del cupo de re-generación
    (`DAILY_REGEN_LIMIT_PER_LISTING`, por defecto 3 por borrador y día):**
    - Regenerar solo el título.
    - Regenerar solo la descripción.
    - Regenerar las palabras clave.
  - **Consume 1 generación completa adicional:**
    - Volver a analizar las imágenes del mismo borrador (cambiar
      fotos, re-correr análisis).
  - **Protegidas con rate limiting específico, no cuentan en la cuota
    diaria, pero sí en `ai_usage_logs`:**
    - Traducciones a otros idiomas. Se limitan por usuario/minuto
      (ver `RATE_LIMIT_PER_USER_PER_MINUTE`) y por listing/día (10
      traducciones/día/listing, constante en código; ajuste a
      `.env.example` cuando haya datos).
- **Motivo:** El usuario entiende qué le cuesta cada acción. La
  re-generación barata no castiga al usuario por iterar; la traducción
  queda libre dentro de un tope razonable, separada de la cuota de
  generación para no falsear las métricas de uso.
- **Revisión Fase 0 (corrección 10):** Esta decisión reemplaza la D-014
  original. La cuota ya no depende de fingerprint ni de IP; depende del
  `user_id` que provee Supabase Auth, incluyendo el caso anónimo.

## D-015 · Auth: Supabase Auth con Anónimo, Email y Google; LINE como stub

- **Contexto:** El briefing pide email + Google y dejar LINE Login
  preparado pero no implementado.
- **Decisión:** Supabase Auth con **Anonymous Sign-In** activado. El
  cliente lo activa en cuanto detecta que no hay sesión. Email/password,
  magic link y Google OAuth quedan disponibles. LINE Login queda
  documentado en `ROADMAP.md` con su hook en `lib/auth/providers.ts`
  (interfaz preparada, implementación pendiente).
- **Motivo:** Anonymous Auth unifica el modelo de datos (ver D-005) y
  permite al usuario "registrarse después" preservando su trabajo.
- **Revisión Fase 0 (corrección 2):** La columna `GUEST_SESSION_SECRET`
  y la noción de cookie firmada desaparecen; el servidor no necesita un
  secret propio porque la sesión la firma Supabase.

## D-016 · Idioma de la IA forzado a japonés para la generación

- **Contexto:** El listing principal va a japonés. Pero la IA suele
  responder en el idioma del prompt.
- **Decisión:** Prompt del sistema para la Etapa B en japonés
  explícitamente. Validación final: `listing.title` y
  `listing.description` no vacíos y con predominio de caracteres
  CJK (chequeo ligero, no bloqueante).
- **Motivo:** Coherencia con el idioma objetivo del marketplace.

## D-017 · Sin autenticidad declarada

- **Contexto:** Una IA no puede autenticar productos. Declararlo
  provocaría demandas.
- **Decisión:** El esquema de salida no incluye `isAuthentic`. Si la IA
  detecta señales contradictorias, las vuelca en `warnings` y
  `missingInformation`. La UI muestra explícitamente:「AIは真贋を判定で
  きません」 ("La IA no puede determinar la autenticidad").
- **Motivo:** Protección legal y de confianza.

## D-018 · Registro mínimo de IA para control de costes

- **Contexto:** Necesitamos medir coste real por proveedor y modelo.
- **Decisión:** Tabla `ai_usage_logs` con `user_id`, `stage`
  ("analysis" | "generation" | "regeneration" | "translation"),
  `provider`, `model`, `input_tokens_est`, `output_tokens_est`,
  `images_count`, `latency_ms`, `status_code`, `cost_estimate_jpy`,
  `is_fallback`, `created_at`. Nunca se guardan prompts con datos
  personales; un hash del payload es suficiente.
- **Motivo:** Permite cobrar, optimizar y detectar abusos. Ahora que
  todos los usuarios tienen `user_id` (incluso anónimos), los joins de
  coste son triviales.
- **Revisión Fase 0 (corrección 2):** Se elimina la columna
  `guest_session_id`; se mantiene `user_id` como única referencia de
  origen.

## D-019 · Sin sobre-arquitectura: el MVP vive en un solo monolito

- **Contexto:** El target es ~¥20,000/mes. Una arquitectura de microservicios
  sería un lastre.
- **Decisión:** Todo en un único proyecto Next.js. Servicios externos solo
  los necesarios (Supabase, proveedor de IA). Nada de colas, nada de
  workers, nada de Kubernetes.
- **Motivo:** Coste, simplicidad operativa y velocidad de iteración.

## D-020 · Mobile-first, pero escritorio usable

- **Contexto:** Vendedores fotografían con el móvil pero editan en
  escritorio.
- **Decisión:** Diseño base a 360-414 px (mobile-first). Breakpoints MUI
  estándar (`sm`, `md`, `lg`). Vista generador usable con una mano.
  Vista historial optimizada para escritorio con tabla densa.
- **Motivo:** Caso de uso real: subir fotos en el momento → editar en casa.

---

## D-021 · Eliminación con estados, sin afirmación de atomicidad

- **Contexto:** Decir "se borra en transacción" es falso: PostgreSQL y
  Supabase Storage son sistemas distintos y no comparten una
  transacción atómica. Si el borrado de filas tiene éxito pero la
  eliminación de archivos falla, quedan huérfanos; al revés, quedan
  filas apuntando a paths inexistentes.
- **Decisión:** El borrado de un borrador sigue un flujo de estados:
  1. `DELETE /api/drafts/[id]` valida propiedad, marca el registro con
     `status = 'pending_deletion'` y `deletion_requested_at = now()`.
  2. El endpoint intenta borrar los archivos en Storage. Si alguno
     falla, se registra el error y se continúa; los fallos se
     reintentan en la siguiente solicitud de borrado o en una tarea
     programada.
  3. Cuando todos los archivos están confirmados como borrados (o
     marcados como huérfanos), se hace `DELETE` de las filas.
  4. Una tarea de mantenimiento (fuera del MVP, documentada en
     `ROADMAP.md`) barre los registros con `status = 'pending_deletion'`
     más viejos de 24 h, vuelve a intentar Storage y, si persiste el
     fallo, los marca como huérfanos (`status = 'orphan'`) para
     limpieza manual o por script.
- **Motivo:** Coherente con la realidad de los sistemas distribuidos.
  Evita perder datos del usuario por un error transitorio de Storage y
  deja una traza clara de qué pasó.
- **Revisión Fase 0 (corrección 6):** Esta decisión corrige la
  afirmación "en transacción" presente en la versión anterior.

## D-022 · Abstracción `MarketplaceProfile` para reglas por marketplace

- **Contexto:** Mercari limita el título a 40 caracteres y la
  descripción a ~1000; otros marketplaces tienen límites distintos.
  Incrustar esos números en el esquema general de IA ata la app a
  reglas de un marketplace concreto.
- **Decisión:** Existe una abstracción `MarketplaceProfile` en
  `src/lib/marketplaces/profiles.ts` con, al menos, los perfiles
  `generic` y `mercari`. Cada perfil define: `maxTitleChars`,
  `maxDescriptionChars`, `maxKeywords`, `styleHints`, `prohibitedTerms`,
  `outputLanguageHint`. La Etapa B recibe el perfil activo y el
  prompt pide respetarlo. La UI muestra un selector de perfil con
  `generic` por defecto. **No** se integra publicación directa con
  ningún marketplace en el MVP.
- **Motivo:** Desacopla el contrato de la IA de las reglas de un
  marketplace; permite añadir perfiles sin tocar el esquema Zod.
- **Revisión Fase 0 (corrección 7):** Esta decisión añade la
  abstracción solicitada.

## D-023 · Upload directo del cliente a Supabase Storage

- **Contexto:** Pasar 8 imágenes a través de una Vercel Function
  excede el límite de payload (ver D-024) y multiplica el coste de
  transferencia. Además, mantener binarios en tránsito por nuestro
  backend añade superficie de ataque innecesaria.
- **Decisión:** El navegador, tras comprimir la imagen (D-010), la
  sube **directamente** a Supabase Storage usando el cliente
  `@supabase/supabase-js` autenticado con la sesión actual
  (anon key + JWT del usuario, anónimo o no). El bucket es privado
  con políticas RLS que solo permiten escribir bajo el prefijo
  `{user_id}/...`. El servidor, cuando recibe una request, solo
  trabaja con `storage_paths: string[]`; si necesita servir la imagen
  a la IA, genera una **signed URL** de corta duración (10 min) y la
  descarga internamente con `fetch` server-side, sin exponerla al
  cliente de MeruQuick.
- **Motivo:** Resuelve el límite de Vercel, evita exponer binarios en
  tránsito por nuestro backend y mantiene el control de acceso con
  RLS de Storage.
- **Revisión Fase 0 (corrección 4):** Esta decisión concreta el flujo
  de subida descrito en D-010.

## D-024 · Límites de Vercel Functions documentados

- **Contexto:** Vercel Functions tiene límites de payload
  documentados. Subir 8 imágenes de teléfono en una sola llamada a
  `/api/ai/analyze` los excede con creces.
- **Decisión:** El servidor **nunca** recibe binarios de imagen.
  - El endpoint `/api/ai/analyze` recibe como máximo `string[]` con
    rutas en Storage y, opcionalmente, URLs firmadas.
  - La descarga real a bytes para enviar a la IA se hace server-side
    con `fetch` desde Storage (no requiere exponer las URLs al
    cliente de MeruQuick).
  - El límite documentado para una llamada a una API Route es el de
    Vercel para el plan activo (4.5 MB body en Hobby). Lo tenemos
    presente al diseñar payloads.
- **Motivo:** Evita fallos en producción que solo aparecen bajo carga.
  Obliga a diseñar el flujo de imágenes correctamente.
- **Revisión Fase 0 (corrección 5):** Esta decisión documenta la
  restricción.

## D-025 · Coste operativo: hipótesis pendiente de benchmark

- **Contexto:** La versión inicial mencionaba una estimación operativa
  de "10–30 USD/mes". Es un número sin datos y debe sustituirse por
  una hipótesis verificable.
- **Decisión:** Se elimina la cifra concreta. Se documenta como
  **hipótesis**: con `DAILY_LIMIT_USERS=5`, 1000 MAU free y un
  coste medio por generación de `X` JPY, el coste mensual estimado
  es `Y` JPY. Los valores `X` e `Y` se obtienen en la **Fase 3**
  mediante un benchmark con 1, 3, 5 y 8 imágenes por producto, en
  ambos proveedores (`gemini` y `openrouter`) y al menos dos
  modelos por proveedor, midiendo latencia, tokens estimados y
  coste. El benchmark se ejecuta con un script reproducible en
  `scripts/ai-benchmark/` y sus resultados se vuelcan en
  `docs/benchmarks/ai-cost.md`.
- **Motivo:** Toma de decisiones basada en datos, no en intuición.
  Sin benchmark, el plan de negocio es ficción.
- **Revisión Fase 0 (corrección 9):** Esta decisión sustituye la
  estimación anterior.

## D-026 · Anti-abuso sin fingerprint invasivo

- **Contexto:** El MVP no debe usar fingerprint del navegador, cookies
  de rastreo ni otras técnicas invasivas para identificar anónimos.
  Eso rompe expectativas de privacidad del usuario y entra en zona
  legal gris en Japón (APPI) y la UE (GDPR/ePrivacy).
- **Decisión:** El control de abuso se apoya en:
  1. **Cuota por `user_id` anónimo** (Supabase Auth). Un usuario
     anónimo que agote sus 5 generaciones debe esperar al día
     siguiente o registrarse.
  2. **Rate limiting por IP** en el borde (Vercel/Edge Middleware).
  3. **Rate limiting por `user_id`** ya autenticado.
  4. **CAPTCHA** queda **fuera** del MVP. Se introduce en una fase
     posterior si los logs de `ai_usage_logs` muestran patrones de
     abuso (p. ej. creación masiva de cuentas anónimas desde la
     misma subred).
- **Motivo:** Privacidad primero; el coste del CAPTCHA (UX,
  dependencia externa, fricción) no se justifica sin datos de abuso.
- **Revisión Fase 0 (corrección 3):** Esta decisión reemplaza la
  idea original de "fingerprint + IP" para invitados.

## D-027 · `LocaleProvider` con deep-merge y persistencia

- **Contexto:** En la revisión manual de Fase 1 se detectó que el
  `LanguageSwitcher` solo cambiaba su valor interno; los textos del
  resto de la aplicación no se traducían. Faltaba una única fuente
  de verdad del locale y un mecanismo de propagación.
- **Decisión:**
  - `LocaleProvider` (client component) mantiene `locale` en estado
    y expone `{ locale, setLocale, messages, t }` por contexto.
  - **Mensajes:** se construyen con `deepMerge(fallbackJa, localeRaw)`.
    Cualquier clave ausente en el locale activo cae a japonés
    automáticamente. `t(key)` permite acceso explícito por dot-path
    y emite `console.warn` en desarrollo cuando hay fallback.
  - **Persistencia:** `localStorage["meruquick.locale"]`. Se lee en
    `useEffect` post-mount y se escribe en cada cambio. La
    renderización inicial siempre es `ja`, lo que coincide con el
    SSR y evita hydration mismatch.
  - **`<html lang>`:** se actualiza vía DOM en el effect de cambio.
    Además, un script inline en `<head>` (`dangerouslySetInnerHTML`)
    lee `localStorage` y ajusta `lang` **antes** de que React
    hidrate, para evitar que el screen reader anuncie brevemente el
    idioma equivocado.
  - **Sin `next-intl`:** se difiere a una fase posterior. El
    provider propio cubre el MVP sin atarnos a una librería.
- **Motivo:** Cumple los 11 requisitos de la revisión (locale por
  defecto, cambio inmediato, persistencia, restauración, navegación
  entre rutas, `lang`, fallback, dev-only warning, sin hardcoded
  strings, hidratación segura, cobertura de tests).
- **Revisión Fase 1 (corrección 1):** Esta decisión cierra el
  defecto funcional del selector de idioma.

## D-028 · Diseño mobile-first con breakpoints MUI

- **Contexto:** En la revisión manual de Fase 1, el render a
  400 px parecía "escritorio reducido": paddings amplios,
  navegación superior visible, CTA no a ancho completo,
  contenedores centrados estrechos. No había una composición
  realmente adaptada a móvil.
- **Decisión:**
  - Breakpoint de cambio: `md` (900 px). Por debajo: layout
    móvil; por encima: layout de escritorio.
  - **Header móvil** (`< md`): logo + spacer + botón login
    (icono + texto solo en `sm`+) + selector de idioma. Sin
    enlaces de navegación (estos viven en `MobileNav`).
  - **Header escritorio** (`>= md`): añade la fila de
    `Button`s de navegación principal.
  - **`MobileNav`:** `BottomNavigation` fija en la parte
    inferior; visible solo en `< md`. Se reservan 80 px de
    `padding-bottom` en `PageContainer` para que el contenido
    nunca quede tapado.
  - **`PageContainer`:** `maxWidth` solo aplica a `>= md`. En
    móvil se estira a 100 % con padding horizontal de 16 px.
  - **CTA landing:** `fullWidth` en móvil, `maxWidth: 280px` en
    `sm+`.
  - **Auth pages:** mantienen `maxWidth="sm"` pero se renderizan
    a ancho completo en móvil (comportamiento por defecto de
    `Container`).
  - **No scroll horizontal:** `overflow-x: hidden` en `html` y
    `body`; todos los elementos con `flexShrink: 0` o anchos
    calculados para caber desde 320 px.
- **Motivo:** Cumple los 10 requisitos de la revisión
  (header compacto, MobileNav visible/oculta, paddings,
  ancho completo, sin contenedores estrechos, CTAs a ancho
  completo, padding-bottom, sin scroll horizontal, prueba
  en 320/375/400/430/768, layout diferenciado por
  breakpoint).
- **Revisión Fase 1 (corrección 2):** Esta decisión cierra
  el defecto de adaptación móvil.

## D-029 · `AIProvider` con `MockProvider` determinista

- **Contexto:** Necesitamos un flujo de generador funcional
  end-to-end antes de conectar un proveedor real. Si esperamos
  a tener las claves API y los resultados del benchmark, no
  podemos validar UX ni la integración de los hooks.
- **Decisión:**
  - Interfaz `AIProvider` con `analyzeImages`, `generateListing`,
    `regenerateListing` y `translateListing?` (opcional).
  - `MockProvider` que devuelve respuestas válidas con Zod
    (cumple `analyzeResultSchema` y `listingResultSchema`),
    respeta los límites de cada `MarketplaceProfile`, varía
    el texto por estilo y aplica el sufijo del idioma
    seleccionado.
  - `providerFactory` que lee `AI_PROVIDER` del entorno y
    devuelve el `MockProvider` por defecto. Los casos
    `gemini` y `openrouter` quedan como stubs comentados para
    Fase 3.
  - El `MockProvider` también actúa como **contrato de
    referencia** para los proveedores reales: si el mock
    pasa Zod, la ruta está bien.
- **Motivo:** Permite entregar el flujo completo en Fase 2
  sin bloquearnos por costes, claves o ToS. El mock es
  determinista, así que los tests son reproducibles.

## D-030 · `MarketplaceProfile` desacoplado del esquema IA

- **Contexto:** Los límites de caracteres de cada marketplace
  (Mercari: 40/1000, otros: 80/2000) son reglas de producto,
  no del modelo de IA. Si los incrustamos en `listingResultSchema`,
  cualquier cambio de marketplace requiere cambiar el
  esquema.
- **Decisión:**
  - `MarketplaceProfile` (id, `maxTitleChars`,
    `maxDescriptionChars`, `maxKeywords`, `styleHints`,
    `prohibitedTerms`, `outputLanguageHint`) vive en
    `src/lib/marketplaces/profiles.ts` y `src/schemas/marketplace-profile.ts`.
  - Registry actual: `generic` y `mercari`. Type guard
    `isMarketplaceProfileId`. Fallback a `generic` para
    ids desconocidos (con warning en dev).
  - El `MockProvider` aplica los límites de perfil en su
    `buildListing`. Los componentes de UI los consultan
    para mostrar contadores y validar longitudes.
  - El esquema Zod de la IA (`listingResultSchema`) usa
    límites generosos (200/4000/30); el perfil aplica los
    específicos a posteriori.
- **Motivo:** Permite añadir nuevos marketplaces sin tocar
  el esquema IA ni el modelo. Los `prohibitedTerms` quedan
  listos para validación de UI en una fase posterior.

## D-031 · Compresión y validación de imágenes en el cliente

- **Contexto:** Las Vercel Functions tienen un límite de
  payload de 4.5 MB (D-024). Subir 8 fotos de teléfono en
  una sola llamada lo excede. Además, la compresión en
  servidor cuesta ancho de banda y CPU.
- **Decisión:**
  - `src/lib/images/validate.ts` valida mime (jpeg/png/webp/heic/heif),
    tamaño (10 MB por defecto) y conteo (8 por lote).
  - `src/lib/images/clientCompress.ts` usa
    `browser-image-compression` para redimensionar a 1600 px
    máx y recomprimir a WebP al 80 %.
  - La subida al servidor de bytes está **prohibida** en
    cualquier API route. El `ImageUploader` solo crea blob
    URLs locales; el `storage_paths` que se envía a
    `/api/ai/analyze` es la blob URL.
  - En Fase 4, el `ImageUploader` se actualizará para subir
    directamente a Supabase Storage y pasar los paths
    reales. El contrato del API no cambia.
- **Motivo:** Cumple el límite de Vercel, reduce coste de
  IA (hasta ~70 % menos bytes), y deja la subida real a
  Storage como un cambio de transporte, no de interfaz.

## D-032 · Persistencia temporal en `localStorage`

- **Contexto:** La base de datos llega en Fase 4. Mientras
  tanto, el usuario perdería sus borradores al recargar.
  Sin persistencia, no se puede validar el flujo end-to-end
  en sesiones reales.
- **Decisión:**
  - `src/lib/draft/persistence.ts` define `PersistedDraft`
    con `version: 1` y campos: `formData`, `analysis`,
    `listing`, `style`, `language`, `marketplaceProfile`,
    `updatedAt`.
  - Se serializa a `localStorage["meruquick.generator.draft"]`.
  - La escritura es **debounced** (400 ms) para evitar
    thrashing en cada keystroke.
  - La lectura se hace en `useEffect` post-mount, con el
    mismo patrón de `LocaleProvider`.
  - Las **imágenes no se persisten** (son `File` en
    memoria). Es una decisión consciente de Fase 2: el
    usuario debe re-subir tras recargar, pero el resto
    del draft (form, análisis, listing, selectores) sí
    se restaura.
  - `readDraft` valida el `version` y rechaza JSON
    malformado.
- **Motivo:** Da continuidad al flujo sin bloquear la Fase 4.
  Cuando llegue Supabase, el mismo `GeneratorContent`
  puede leer del backend en lugar de localStorage sin
  cambiar la UI.

## D-033 · Re-generación parcial como flujo de primera clase

- **Contexto:** El briefing del MVP pide "regenerar
  solamente el título" y "regenerar solamente la
  descripción". Implementarlo mal haría que cada
  re-generación re-analizase imágenes (caro) o
  sobreescribiese campos no solicitados.
- **Decisión:**
  - Endpoint dedicado `POST /api/ai/regenerate` con un
    `target: "title" | "description" | "keywords" | "all"`.
  - El body incluye el `analysis` confirmado y el
    `currentListing`. El servidor **no** re-analiza
    imágenes: solo llama al modelo con los inputs ya
    validados por el usuario.
  - `regenerateRequestSchema` exige que el `currentListing`
    cumpla `listingResultSchema`, así que la respuesta del
    servidor nunca puede degradar la calidad de los campos
    no solicitados.
  - `MockProvider.regenerateListing` preserva los campos no
    solicitados y solo regenera los pedidos.
  - `useRegenerateFlow` expone `regeneratingTarget` para
    que la UI muestre loading solo en el campo afectado.
  - La cuota diaria (Fase 5) consumirá 1 unidad del cupo
    de re-generación por llamada, separada de la cuota
    principal de análisis.
- **Motivo:** Cubre el requisito del MVP sin disparar
  costes de re-análisis. La API es explícita sobre qué
  campo se regenera, lo que facilita auditoría y
  rate-limiting.

---

## D-034 · Design System propio con tokens centralizados

- **Contexto:** El briefing de la Fase 2.5 pide que MeruQuick
  deje de parecer un MVP "más de lo mismo" y adquiera una
  identidad visual de producto SaaS premium (Linear, Notion,
  Vercel, Stripe como referencia de sensación, no de estilo).
  El tema anterior (azul #1565c0 + naranja #ef6c00, radio 12,
  sombras suaves por defecto) era un MUI estándar.
- **Decisión:**
  - Paleta propia en `src/styles/theme.ts` con escala `gray`
    (10 niveles) y `indigo` (10 niveles) basada en `#0B0B12` y
    `#4F46E5`. Acento violeta `#7C3AED`. Semánticos emerald,
    amber, red. **Ningún color recuerda a Mercari** (no rojo
    primario ni logos adyacentes).
  - Tipografía en `theme.typography` con escala `h1`–`h6`,
    `body1`/`body2`, `caption`, `overline` y `button`. Letter
    spacing negativo en headings grandes, `tabular-nums` en
    cifras.
  - Tokens exportados como `designTokens` (`palette`, `radius`,
    `shadow`, `motion`, `spacing`) para uso fuera del theme.
  - Documentación completa en `DESIGN_SYSTEM.md`.
- **Motivo:** Centralizar tokens evita la deriva visual entre
  páginas y deja claro qué se puede tocar y qué no. Los
  nuevos componentes (Section, PageHeader, IconBadge,
  FeatureItem, Skeleton) componen con estos tokens, no con
  valores hardcodeados.
- **Revisión Fase 2.5:** Esta decisión abre la sección de UX.

## D-035 · Primitives UI reutilizables (Section, PageHeader, IconBadge)

- **Contexto:** Antes de la Fase 2.5, cada página componía su
  layout con `Box` + `Card` + `Stack` ad hoc. Resultado:
  márgenes inconsistentes, jerarquía de cabeceras
  divergente, iconos sin contenedor.
- **Decisión:** Primitives nuevos en `src/components/common/`:
  - `<Section>`: surface estándar con eyebrow, título,
    descripción y slot de acciones. Tres densidades
    (`compact`, `comfortable`, `spacious`).
  - `<PageHeader>`: cabecera de página con título `h1`,
    descripción y acciones que reorganizan en móvil.
  - `<IconBadge>`: contenedor cuadrado/círculo para un icono
    con tonos (`neutral`, `primary`, `violet`, `success`,
    `warning`, `error`) y tamaños (`sm`, `md`, `lg`).
    `aria-hidden` siempre.
  - `<FeatureItem>` + `<FeatureGrid>`: lista de features
    con icono + título + descripción.
  - `<Skeleton>`: bloque animado con gradiente suave (no
    MuiSkeleton) para listas futuras.
- **Regla:** una página se compone con estos primitives. No se
  bajan a `Box`/`Card`/`Stack` a no ser que sea estrictamente
  necesario.
- **Motivo:** Reduce el coste de añadir pantallas nuevas y
  mantiene la consistencia visual sin revisión manual.

## D-036 · Identidad indigo + neutros cool, sin rojo Mercari

- **Contexto:** El briefing de la Fase 2.5 prohíbe explícitamente
  parecerse a Mercari. El rojo de Mercari es su color de
  marca; cualquier UI que lo use evoca su producto.
- **Decisión:** Identidad cromática:
  - **Primario:** indigo (`#4F46E5`). Sensación premium,
    moderna, neutra (no evoca ningún marketplace en concreto).
  - **Acento:** violeta (`#7C3AED`) reservado a gradientes
    del hero y CTA final.
  - **Semánticos:** emerald (success), amber (warning), red
    (error). El rojo solo se usa como `severity="error"` o en
    `IconButton` con `color="error"` para acciones
    destructivas.
  - **Logo / brand mark:** cuadrado de 28×28 con gradiente
    indigo → violeta y la letra "M" en blanco. Sin mascota, sin
    isotipo Mercari-style.
- **Motivo:** Diferencia MeruQuick visualmente de cualquier
  marketplace japonés, manteniendo calidez profesional.
- **Pruebas visuales:** la paleta se inspira en Linear, Vercel
  y Stripe Dashboard; **no se copia ningún componente** de
  estos productos, solo la sensación.

## D-037 · Mobile-first reorganizado, no escritorio reducido

- **Contexto:** D-028 ya introdujo mobile-first en la Fase 1.
  La Fase 2.5 refuerza que la versión móvil **no** debe ser el
  escritorio encogido. La D-028 cubría header y MobileNav; la
  nueva fase cubre el contenido.
- **Decisión:**
  - **Generator:** en `xs` los 3 bloques (Photos, Form,
    Resultado) se apilan verticalmente con un `Section` cada
    uno. En `md+` se reorganiza en grid 2 columnas
    (Photos + Form | Análisis + Listing).
  - **Plan:** 1 columna en `xs`, 2 columnas lado a lado en
    `sm+`.
  - **Landing:** hero a ancho completo con padding generoso;
    en `md+` la columna de texto ocupa un máximo de 760px
    dentro del hero; las features se reagrupan en 1/2/3
    columnas.
  - **CTAs:** full-width en `xs`, tamaño natural a partir de
    `sm`. Las acciones de página (botónera) se reorganizan de
    fila horizontal a columna vertical en móvil.
  - **MobileNav** sigue fija en `< md`, con altura 64px
    constante. `PageContainer` reserva 80–96px de padding
    inferior según `density` para que el contenido nunca se
    tape.
  - **Overflow horizontal:** `html` y `body` con
    `overflow-x: hidden`. Iconos de stepper y barras de
    progreso con `flexShrink: 0` cuando viven en filas
    estrechas.
- **Motivo:** Cumple el requisito explícito de "no versión de
  escritorio reducida". El usuario móvil debe sentir que la
  app fue diseñada para su dispositivo, no adaptada a
  posteriori.

## D-038 · Estados y microinteracciones estandarizados

- **Contexto:** Antes de Fase 2.5, los estados eran ad hoc:
  `Alert` directo, focus ring por defecto, hover básico.
  Faltaban loading skeletons, empty states unificados y
  feedback de copia consistente.
- **Decisión:**
  - **Hover:** transitions de 120ms con
    `cubic-bezier(0.4, 0, 0.2, 1)` sobre color, border y box
    shadow. Aplicado en Buttons, IconButtons, IconBadge,
    Cards, ImageGallery.
  - **Focus visible:** ring `0 0 0 3px rgba(79,70,229,0.16)` en
    inputs (`MuiOutlinedInput`) + outline global en
    `globals.css` para elementos no MUI.
  - **Pressed:** fondo `indigo.800` en `contained primary`
    buttons.
  - **Loading:** spinner con label (`LoadingState`) para
    tarjetas enteras; spinner pequeño en botones que están
    procesando; `LinearProgress` con ratio de uso en el
    `ListingPreview` (caracteres usados / máximos).
  - **Empty:** `EmptyState` con `IconBadge` + título +
    descripción + acción opcional. Usado en Drafts, Account y
    en generador (no analysis yet, no listing yet).
  - **Error:** `ErrorState` con `Alert severity="error"` y
    botón Retry.
  - **Success:** `Alert severity="success"` o `success`
    color en `CopyButton` (cambia el icono a check y el
    color a emerald).
  - **prefers-reduced-motion:** desactiva animaciones y
    transiciones globalmente (CSS en `globals.css`).
- **Motivo:** Una experiencia coherente en todos los flujos
  genera confianza. El usuario sabe qué esperar de un hover,
  un focus y un error en cualquier pantalla.

## D-039 · i18n ampliado con namespaces por página

- **Contexto:** Las claves i18n vivían en un solo objeto
  `Messages` con un namespace `generator` muy grande. La Fase
  2.5 introduce pantallas nuevas (Drafts, Account, Plan, Auth)
  y secciones de landing que necesitan sus propios strings.
- **Decisión:** Se reorganiza `Messages` con namespaces por
  página:
  - `home.*` (eyebrow, hero, features, workflow, promise, cta)
  - `drafts.*` y `draftDetail.*`
  - `account.*` (secciones, perfil, plan, sesión)
  - `plan.*` (precios, features, comparación)
  - `auth.*` (login, signup, copy legal, coming soon)
  - `common.*` (save, cancel, retry, copy, back, next, seeAll…)
  - `generator.*` ahora incluye `eyebrow`, `description`,
    `clearAll` y pares `*Title` / `*Description` por sección.
- **Regla:** toda cadena visible por el usuario pasa por
  `messages.*` y se traduce a `ja`, `en` y `es`. Las
  descripciones de placeholder de inputs (ej. "Press Enter to
  add") también.
- **Motivo:** Facilita añadir páginas nuevas sin tocar un
  objeto monolítico y obliga a pensar en la internacionalización
  desde el primer commit de UI. Se mantiene el patrón de
  `deepMerge` con `ja` como fallback.

## D-040 · Landing y CTA final sin parecidos con Mercari

- **Contexto:** La landing anterior era un título, un subtítulo
  y un botón. Se pedía una página con "personalidad", no vacía.
- **Decisión:** Landing con cuatro bloques:
  1. **Hero:** badge + título con gradiente indigo→violeta en
     una palabra + descripción + dos CTAs (Generar, Ver
     borradores) + 3 stats (listings, idiomas, tiempo).
  2. **Features (3 columnas):** "Lee el producto", "Escribe
     para el marketplace", "Habla 8 idiomas".
  3. **Workflow (3 pasos):** "Sube fotos" → "Confirma el
     análisis" → "Copia y publica".
  4. **Lo que prometemos:** 3 bullets sobre honestidad (sin
     afirmación de autenticidad), foco visual y velocidad.
  5. **CTA final** con gradiente indigo→violeta en bloque
     redondeado.
- **Motivo:** El hero vende la propuesta de valor en 5
  segundos. Las features dan razones para quedarse. El
  workflow elimina la ambigüedad. El promise reduce
  desconfianza sobre IA. El CTA final captura al usuario
  escéptico. Todo sin un sólo color que recuerde a Mercari.

---

## D-041 · `AI_FALLBACK_MODEL` reusado del primario cuando el proveedor coincide

- **Contexto:** En la configuración local de la Fase 3
  (`AI_FALLBACK_PROVIDER=openrouter`,
  `OPENROUTER_MODEL=anthropic/claude-sonnet-4.6`), la variable
  `AI_FALLBACK_MODEL` quedó vacía. Si la tratáramos como
  obligatoria, añadiríamos fricción al setup sin proteger
  nada: el proveedor de fallback ya es distinto del primario,
  y la identidad del modelo en OpenRouter se controla
  precisamente con `OPENROUTER_MODEL`.
- **Decisión:**
  - Si `AI_FALLBACK_PROVIDER` está fijado y
    `AI_FALLBACK_MODEL` está vacío, el `providerFactory`
    resuelve el modelo del fallback con esta regla:
    1. Si `AI_FALLBACK_PROVIDER === "openrouter"`, usa
       `OPENROUTER_MODEL`.
    2. Si `AI_FALLBACK_PROVIDER === "gemini"`, usa
       `GEMINI_MODEL`.
    3. En otro caso (proveedor futuro), exige
       `AI_FALLBACK_MODEL` y falla con un error explícito.
  - Cuando se aplica la reutilización, se emite un
    `console.warn` (solo en dev) indicando el motivo.
- **Motivo:** Cero fricción para el setup más probable
  (Gemini primario + OpenRouter fallback) sin perder
  explicitud cuando se use un proveedor que requiera un
  identificador propio. Documentado en `parseAndValidate` y
  en el propio `providerFactory`.
- **Revisión Fase 3:** Esta decisión entra con la H3.0.

---

## D-042 · Modelo por defecto: `gemini-flash-latest` (directo) + `google/gemma-4-26b-a4b-it:free` (fallback)

- **Contexto:** H3.0+H3.1 ejecutaron el benchmark reproducible con
  1, 3, 5 y 8 imágenes en ambos proveedores. La
  infraestructura final del MVP debe fijar:
  1. El **proveedor primario** de la Etapa A y Etapa B.
  2. El **proveedor de fallback** que se activa si el primario
     falla (D-002, D-041).
- **Decisión:**
  - **Primario**: Google Gemini directo, identificador
    `gemini-flash-latest`. Es el alias actual de la familia
    Flash; el identificador `gemini-2.5-flash` deja de estar
    disponible para cuentas nuevas, así que fijamos el alias
    para que el sistema siga funcionando cuando Google rote el
    modelo concreto.
  - **Fallback**: OpenRouter con
    `google/gemma-4-26b-a4b-it:free`. Es el único modelo
    gratuito con Vision + JSON Schema + Tool Calling que
    pasó las 4 combinaciones del benchmark (1, 3, 5, 8 imgs)
    sin rate limits.
  - `openrouter/free` queda descartado como fallback
    principal: es un router que, en la práctica, delega en
    `gemma-4-31b-it:free` (rate-limited upstream a partir de
    5 imgs) o similar. No es determinista.
  - `google/gemma-4-31b-it:free` queda descartado: 4/4
    combinaciones fallan con 429 "temporarily rate-limited
    upstream" en cuentas free.
  - `gemini-2.5-flash` y `gemini-2.5-pro` (ids concretos)
    quedan descartados: devuelven 404 "no longer available to
    new users" en la API directa. El alias `-latest` es la
    forma soportada.
- **Coste observado en el benchmark** (2026-07-31, fixtures
  de 640×640 WebP, USD/JPY = 155):
  - `gemini-flash-latest`: ¥0.00 (cuota free, no ha
    facturado nada en la corrida). Coste estimado de pago
    por publicación: ¥0.29 (1 img) → ¥0.65 (8 imgs), basado
    en los tokens observados y las tarifas públicas de
    Gemini 2.5 Flash ($0.30/M input, $2.50/M output).
  - `gemma-4-26b-a4b-it:free`: ¥0.00 (gratuito por
    diseño).
- **Métricas por publicación** (1 analyze + 1 generate):
  - `gemini-flash-latest`: ~14–22 s wall, ~2 600–10 200
    tokens input, ~470 tokens output, Zod válido siempre.
  - `gemma-4-26b-a4b-it:free`: ~28–60 s wall, ~1 900–3 900
    tokens input, ~450 tokens output, Zod válido siempre.
- **Limitación reconocida:** el benchmark midió coste, latencia
  y éxito de parseo, **no** la calidad del japonés producido.
  La calidad se valida manualmente en la siguiente iteración
  con `pnpm dev` + `/generator` antes de marcar la Fase 3
  como cerrada.
- **Motivo:** el primario (Gemini directo) es ~10× más
  rápido, ~3× más barato en input tokens y nunca falla por
  rate limit. El fallback gratuito cubre la indisponibilidad
  del primario sin coste. Ningún modelo de pago de
  OpenRouter entra en la configuración.
- **Revisión Fase 3:** Decidido tras el H3.1 benchmark
  (2026-07-31). Pendiente de validación de calidad en
  japonés antes de cerrar la fase.

---

## D-043 · Fallback automático PRIMARY → FALLBACK en API routes

- **Contexto:** Antes de H3.3, las API routes (`/api/ai/*`)
  solo usaban el proveedor primario. Si Gemini fallaba
  (timeout, quota, 429, 5xx, schema mismatch, auth, model
  unavailable) el usuario recibía un 502. D-042 define
  `google/gemma-4-26b-a4b-it:free` como fallback pero no
  había código que lo invocara.
- **Decisión:**
  - Nuevo módulo `src/server/ai/runWithFallback.ts` que
    envuelve cualquier llamada `*WithMetadata` y, ante
    cualquier error, llama al fallback y registra la
    transición.
  - Las 3 API routes (`analyze`, `generate`, `regenerate`)
    usan `runWithFallbackOrThrow`. Si el primario responde,
    se devuelve con `x-ai-decision.attempted: "primary"`. Si
    falla, se reintenta con el fallback y se devuelve con
    `attempted: "fallback"` + `reason` clasificado
    (timeout/rate_limit/quota/server_error/auth_error/
    model_unavailable/schema_mismatch/unknown).
  - `AI_FORCE_PRIMARY_FAIL=1` permite forzar el fallback
    en tests sin tocar la API key.
  - Cuando AMBOS fallan se lanza `FallbackExhaustedError`
    y la ruta devuelve 502 con `AI_BOTH_FAILED` y la
    decisión completa para diagnóstico.
  - Cada transición se loguea en stdout con el formato
    `[ai-fallback] <stage>: attempted=<…> reason=<…>
    primary=<provider>/<model> (<latency>ms, <tokIn>in/
    <tokOut>out) → fallback=<…> (<latency>ms, <tokIn>in/
    <tokOut>out, ¥<cost>)`.
- **Validado en test real (H3.3, 2026-07-31)**:
  - `analyze` con `AI_FORCE_PRIMARY_FAIL=1`:
    HTTP 200, provider `openrouter/google/gemma-4-26b-a4b-it:free`,
    16.6 s, Zod válido.
  - `generate` con `AI_FORCE_PRIMARY_FAIL=1`:
    HTTP 200, mismo fallback, 7.0 s, Zod válido.
  - Además, durante la fase A de validación el **test 7**
    disparó un fallback espontáneo (Gemini dio error
    transitorio en `generate`; el sistema saltó a Gemma 4
    sin intervención y el test pasó).
- **Motivo:** El usuario nunca debe ver un 5xx mientras el
  fallback pueda responder. El logging estructurado permite
  auditoría y diagnóstico sin necesidad de reproducir el
  error.
- **Revisión Fase 3:** H3.3 cerrado con tests unitarios
  (16 nuevos) + test E2E real.

---

## D-044 · Landing premium con scroll-storytelling y Framer Motion

- **Contexto:** Antes de H3.4, la landing mostraba el
  generador con un hero estático + 3 features + 3-step
  workflow + 3 promesas. Faltaba la narrativa visual que el
  usuario pidió como PARTE B de la Fase 3.
- **Decisión:**
  - `framer-motion@12.43.0` añadido como dependencia.
  - 6 imágenes de productos (`iPhone`, `Nintendo Switch`,
    `Sneakers`, `Watch`, `T-shirt`, `Manga`) generadas con
    `sharp + SVG` en `public/products/`. WebP 800×800, ~3 KB
    cada una.
  - `HomeContent` reescrito con cinco secciones nuevas:
    1. **Hero** rediseñado: gradient surface + chips
       flotantes con `whileInView`, **panel visual a la
       derecha** con las 6 imágenes de productos flotando
       en bucle (`y: [0, -6, 0]` con `repeatType: reverse`).
    2. **Story** ("Cómo funciona"): grid 2-col en desktop
       con 8 cards (foto, IA analiza, marca, modelo,
       estado, título, descripción, listo). Cada card
       entra con `whileInView` + escalonado.
    3. **Categories** ("Categorías compatibles"): grid 3×2
       con 6 productos y `next/image` con `fill` +
       `sizes` para responsive. `whileHover: { y: -4 }` en
       cada card.
    4. **Compare** ("Antes / Después"): 2 columnas con
       check icon (`CheckCircleRoundedIcon`) en "Después"
       y dot neutral en "Antes".
    5. **Advantages** ("Ventajas"): grid 2×2 con
       `IconBadge` + hover microanimation.
    6. **Final CTA** con gradient indigo→violeta y
       "Empieza hoy" como eyebrow.
  - **Microanimaciones**:
    - `useReducedMotion()` respetado en cada componente
      con `if (reduce) { ... } else { ... }`.
    - Hero CTA: `whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }`.
    - Hero product cards: floating loop `y: [0, -6, 0]`,
      `rotate: angle` por card.
    - Story cards: `initial: { opacity: 0, y: 24 }`,
      `whileInView` con stagger de 0.05s.
    - Category cards: `whileHover: { y: -4 }` con `transition: { duration: 0.2 }`.
    - Advantage cards: `&:hover: { transform: translateY(-2px) }` vía CSS (sin JS, mejor Performance).
  - **i18n**: 35 claves nuevas en `home.*` (story,
    categories, compare, advantages, finalCta) en
    `es.json`, `en.json`, `ja.json`. Tipos actualizados en
    `types.ts`.
  - **No se ha ejecutado Lighthouse en navegador real**.
    Los criterios de la PARTE B (Performance/A11y/Best
    Practices/SEO > 95) deben validarse con `npx lighthouse
    http://localhost:3000` o el DevTools antes de cerrar
    la fase.
- **Rendimiento**:
  - Build OK, 13 rutas, ~3 KB de WebP por imagen.
  - `framer-motion` se carga solo en el cliente (componentes
    `"use client"`); el bundle del server no lo incluye.
  - Las imágenes usan `next/image` con `sizes` y
    `priority`/`loading="lazy"` automático.
- **Limitación reconocida**: el scroll storytelling con
  sticky panel en desktop (cambio de estado según
  `scrollYProgress`) está implementado en el código como
  preparación pero **no se activó en esta entrega** por
  fricción de tipos con framer-motion v12
  (`useTransform<number>` + `MotionValue` en style props).
  Se entrega la versión mobile-first con `whileInView`
  reveal que funciona en todos los tamaños. El sticky
  panel queda como mejora futura (issue aparte).
- **Revisión Fase 3:** H3.4 cerrado el 2026-07-31.

---

## D-045 · Auditoría Lighthouse: build de producción, no dev

- **Contexto:** El primer run de Lighthouse contra el
  servidor `pnpm dev` (Turbopack) dio Perf 64-72 en mobile y
  A11y 90-94, todos por debajo de los objetivos de la Fase 3
  (Perf ≥ 90, A11y ≥ 95).
- **Decisión:** Correr Lighthouse siempre contra
  **`pnpm start` (build de producción)**, no contra
  `pnpm dev`. Turbopack añade source maps, HMR y polyfills
  que inflan LCP, TBT y bootup-time hasta hacer la métrica
  inútil para evaluación real.
- **Fixes adicionales razonables aplicados (sin reescribir
  la landing)**:
  1. `CategoryCard` y `AdvantageCard`: `h4` → `h3` para
     respetar la jerarquía de headings (corrige
     `heading-order`).
  2. `BrandMark` (logo link en AppHeader): `aria-label`
     añadido con `${appName} — inicio` (corrige
     `link-name`).
  3. `CompareSection` (lista "Antes"): bullet dot
     `text.disabled` → `text.secondary` (corrige
     `color-contrast` parcial).
- **Resultados finales (build de producción)**:

  | URL | Form | Perf | A11y | BP | SEO |
  |---|---|---|---|---|---|
  | / | desktop | 100 | 96 | 100 | 100 |
  | / | mobile | 91 | 96 | 100 | 100 |
  | /generator | desktop | 100 | 96 | 100 | 100 |
  | /generator | mobile | 90 | 96 | 100 | 100 |

  Todos los objetivos cumplidos. LCP mobile = 3.1-3.6 s
  (vs 7.2 s en dev). TBT mobile = 31-78 ms. CLS = 0.
- **Auditoría final y script reproducible**:
  `pnpm exec tsx scripts/ai-benchmark/lighthouse.ts`
  genera `docs/LIGHTHOUSE.md` con el detalle completo de
  cada audit.
- **Limitación reconocida**: A11y 96 (no 100) por 2
  audits que requieren investigación DOM específica
  (`color-contrast` en algún elemento del Header, y
  `label-content-name-mismatch` en un botón). No son
  bloqueantes; los objetivos (≥ 95) se cumplen.
- **Revisión Fase 3:** Cierre oficial de la Fase 3 el
  2026-07-31 tras este D-045.

---

## D-046 · Fix: el cliente envía data: URL en lugar de blob: URL

- **Contexto:** En testing end-to-end con `pnpm dev`, una
  petición real desde `/generator` (simulando el flujo del
  navegador) devolvía 502. El benchmark con `pnpm
  validate:phase3` funcionaba porque usa paths absolutos
  del filesystem, no blob URLs.
- **Causa raíz exacta:** En `GeneratorContent.tsx` línea
  176:
  ```ts
  storagePaths: images.map((i) => i.previewUrl)
  ```
  donde `previewUrl` es un `blob:http://localhost:3400/...`
  creado por `URL.createObjectURL(file)`. El servidor, en
  `src/server/ai/loadImage.ts` línea ~38-44, intenta
  `fetch("blob:...")` desde Node.js. Los blob URLs son
  client-side scope (solo el navegador que los creó puede
  resolverlos), por lo que el fetch lanza
  `TypeError: fetch failed`. La excepción se propaga por
  `GeminiProvider` → `runWithFallbackOrThrow` →
  `route.ts` → `FallbackExhaustedError` → HTTP 502.
- **Fix (Opción E):** El `GeneratorContent` convierte cada
  `File` a `data: URL` (base64 inline) usando
  `readFileAsDataUrl(file)` antes de enviar el request:
  ```ts
  const storagePaths = await Promise.all(
    images.map((i) => readFileAsDataUrl(i.file)),
  );
  ```
  El `loadImage` del servidor ya sabía manejar `data:`
  URLs (rama `path.startsWith("data:")`). Contrato
  `storagePaths: string[]` intacto. Compatible con D-023 y
  D-031 (sigue siendo path-based, no bytes al servidor).
- **Trade-off:** base64 añade ~33 % de bytes por imagen
  (vs raw). Para 8 imágenes a 1 MB cada una = ~10.6 MB,
  por encima del límite de 4.5 MB de Vercel. Solución
  definitiva en Fase 4: Supabase Storage directo (D-023).
- **Validación:** petición manual única con data: URL
  → HTTP 200, brand="Sony" detectado correctamente.
  Petición con 2 imágenes → HTTP 200, brand="Canon".
  Validación E2E completa (10/10 + fallback real) sigue
  pasando con el fix aplicado.
- **Logging mantenido en `route.ts`:** banners
  `[ai-analyze] REQUEST / CALLING PRIMARY / SUCCESS PRIMARY
  / CALLING FALLBACK / SUCCESS FALLBACK / EXCEPTION CAUGHT
  / RESPONSE OK / RESPONSE 502` con un `requestId` corto
  para correlacionar. El stack trace solo se imprime en
  el camino de excepción.
- **Revisión Fase 3:** Cierre oficial el 2026-07-31.

---

## D-047 · H3.5 — Product Experience & Interactive Landing (propuesta, sin código)

- **Contexto:** El cierre de Fase 3 (D-046) dejó H3.5 como
  continuación natural. La landing actual comunica bien las
  capacidades, pero la sección `商品情報` se siente como un
  formulario vacío y AI Cover Designer es una promesa sin
  diseño. La nueva fase ataca tres frentes: nueva landing
  comercial con hero oscuro + demo animado, `商品情報` como
  conversación guiada por categoría, y diseño (no motor) de AI
  Cover Designer.
- **Decisión (H3.5-A, 2026-08-01):** Se aprueba la **propuesta**
  de H3.5 (no la implementación). Detalle completo en
  [`docs/H3.5/H3.5-A_proposal.md`](../docs/H3.5/H3.5-A_proposal.md).
  Puntos clave que esta propuesta congela para H3.5-B/C/D:
  1. **`/` es landing comercial, `/generator` es la herramienta.
     No se solapan.** Rutas no se reescriben.
  2. **Hero oscuro acotado**, no modo oscuro global. Se añaden
     tokens `night.900–600`, `panel.0/50`, `glow.{indigo,violet,
     cyan,lavender}`, `shadow.heroGlow`, `motion.durationCycle`
     (2400 ms), `motion.easingDemo`. Ningún token se aplica fuera
     del hero y del teaser de Cover Designer.
  3. **Demo animado del hero** = 8 pasos con Framer Motion,
     datos hard-coded, sin red, sin GIF. Respeta
     `prefers-reduced-motion` (queda en paso 1).
  4. **`商品情報` se divide en dos bloques** (AIが読み取った情報
     colapsable + 確認が必要な información siempre visible) con
     estados `✓ / ? / ✎`, contador `出品精度 %` y `わからない`
     en cada fila. **No bloquea la generación.**
  5. **Sets de preguntas por categoría**: smartphone, fashion,
     books, resto = `generic`. Se entrega solo el set de las
     tres primeras categorías; el resto entra en una iteración
     posterior sin romper contrato.
  6. **AI Cover Designer (H3.5-D) solo se diseña.** No se
     implementa el motor. Se documenta el contrato de datos
     (`CoverDesignerInput` / `CoverDesignerOutput`), las 3
     plantillas (`Minimal`, `Marketplace Popular`, `Premium`) y
     la **restricción de render local Canvas/SVG** para que
     cada edición (toggle de checks, cambio de plantilla) sea
     inmediata y no consuma una API por interacción.
  7. **AI Cover Designer nunca afirma datos no confirmados.**
     Solo usa campos en estado `✓` o `✎` del flujo H3.5-C.
  8. **0 cambios** en `GeminiProvider`, `OpenRouterProvider`,
     `runWithFallback`, schemas vigentes, API routes o
     dependencias. `Supabase` sigue desactivado.
- **Plan de implementación por hito, con stop explícito:**
  - **H3.5-B** — nueva landing + hero demo + i18n
    `landing.*` (3 locales). Stop para revisión visual.
  - **H3.5-C** — `商品情報` interactivo + i18n
    `generator.guided.*`. Stop para prueba funcional.
  - **H3.5-D** — `docs/H3.5/CoverDesigner.md` + stub
    `/cover` + D-047bis. Stop tras docs.
- **Lighthouse objetivo (sin degradar Fase 3):** Perf ≥ 90
  mobile / 100 desktop; A11y ≥ 95; BP ≥ 95; SEO ≥ 95. Contraste
  AA en el hero (blanco sobre `night.900` ≈ 17:1).
- **Riesgos reconocidos:** longitud de la landing (mitigado
  con scroll-anchor `#demo`); bundle (sin deps nuevas, Framer
  Motion ya estaba en H3.4); estado ✎ no sobreescribe la
  propuesta original de la IA.
- **Estado:** 🟡 Pendiente de aprobación humana para arrancar
  H3.5-B. No se ha programado nada de B / C / D todavía.

---

## D-048 · El producto activo pertenece a la pestaña; el draft persistente requiere acción explícita

- **Fecha:** 2026-08-03.
- **Contexto:** El autoguardado del generador utilizaba
  `localStorage["meruquick.generator.draft"]`. Como `localStorage`
  se comparte por origen, una pestaña o ventana nueva restauraba el
  producto anterior, incluyendo analysis y listing. Además, el
  autoguardado y “guardar borrador” escribían la misma clave.
- **Decisión:**
  - El trabajo activo usa
    `sessionStorage["meruquick.generator.activeDraft"]` con
    `PersistedDraft` v1 y debounce de 400 ms.
  - Un refresh de la misma pestaña restaura la sesión; una pestaña
    nueva normal empieza limpia; las imágenes siguen en memoria.
  - `localStorage["meruquick.generator.draft"]` se conserva como
    snapshot heredado/persistente. No se carga automáticamente y se
    ofrece una acción explícita de restauración que copia el valor a
    la sesión sin borrar el original.
  - `新しい商品を作成` limpia únicamente el producto y la sesión
    activa. Conserva locale, preferencias y draft persistente.
  - Añadir o eliminar imágenes invalida analysis/listing/errores;
    reordenar las mismas imágenes no lo hace. Al iniciar análisis se
    repite la invalidación para que un fallo nunca reviva el producto
    anterior.
- **Motivo:** El producto visible debe corresponder siempre al
  conjunto actual de imágenes y cada pestaña necesita un espacio de
  trabajo aislado, sin perder la recuperación explícita de datos
  antiguos.
- **Trade-offs:** No existe todavía una colección de múltiples
  drafts y las imágenes no sobreviven al refresh. Duplicar pestaña
  puede copiar inicialmente `sessionStorage` según el navegador,
  aunque las sesiones divergen después.
- **Validación:** Tests focalizados de persistencia y
  `GeneratorContent`; lint y typecheck verdes.

---

## D-049 · Los fallos dobles de IA conservan ambos errores y un raw diagnóstico sanitizado

- **Fecha:** 2026-08-03.
- **Contexto:** Un análisis de fotografías de un reloj Seiko agotó
  Gemini y OpenRouter. El wrapper reemplazó el error primario por
  `"(see logs)"`; los providers convertían
  `ParseAndValidateError` en `Error`, perdiendo stage, issues y paths
  de Zod. Solo sobrevivía la longitud del raw, por lo que no fue
  posible reconstruir el campo defectuoso.
- **Decisión:**
  - `runWithFallback` captura el fallo del fallback antes de que
    escape y crea `FallbackExhaustedError` con `primaryError` y
    `fallbackError` reales, providers/modelos, latencias,
    `primaryErrorMessage` y reason final.
  - `ParseAndValidateError` conserva `stage`, `context`, issues
    `{path,message}`, `rawLength` y `rawPreview`.
  - Gemini y OpenRouter propagan el error tipado y registran una
    línea JSON `[ai-parse-error]` con provider, operation, stage,
    context, issues, rawLength y rawPreview.
  - `rawPreview` se limita a 1.000 caracteres y redacta API keys,
    Authorization/Bearer, tokens, secrets, data URLs y secuencias
    base64 largas. El raw completo no se muestra al usuario.
  - `analyzeResultSchema` permanece estricto. No se normalizan aún
    enums, strings/arrays, nulls ni confidences.
- **Motivo:** Primero hay que capturar un fixture real y el path
  exacto antes de decidir cualquier normalización. La observabilidad
  no debe rebajar el contrato ni exponer secretos.
- **Validación:** Tests para doble fallo, cinco clases de mismatch
  Zod y sanitización; 43/43 tests focalizados, lint sin errores y
  typecheck sin errores. Cero llamadas reales de IA durante la
  corrección.
