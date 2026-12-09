# Modelo de datos — MeruQuick

> Diseño inicial de tablas para Supabase (PostgreSQL). Se ejecuta en la
> Fase 4 con migraciones SQL versionadas en `supabase/migrations/`.

## Convenciones

- **PK:** `id uuid default gen_random_uuid()`.
- **Identidad única:** todos los visitantes —registrados o anónimos—
  tienen una fila en `auth.users` provista por Supabase Auth. Cada
  tabla de aplicación tiene `user_id uuid not null references
  auth.users(id) on delete cascade`. No hay columnas
  `owner_type`, `owner_id` ni `guest_session_id` en la aplicación.
- **Timestamps:** `created_at timestamptz default now()`,
  `updated_at timestamptz default now()` (mantenido por trigger).
- **RLS:** activado en todas las tablas desde el día 1.
- **Eliminación:** no es instantánea ni atómica con Storage. Ver
  sección "Estados de borrado".
- **Estados:** valores controlados con `check` cuando aplica.
- **Costes:** la moneda por defecto del log es JPY.

## Diagrama lógico

```
auth.users (Supabase; incluye anónimos)
   │
   ├── profiles (1:1, solo usuarios NO anónimos se completan; los
   │             anónimos tienen fila mínima o ninguna)
   │
   ├── listings (1:N)
   │       ├── listing_images (1:N)
   │       ├── analyses (1:N; permite historial de análisis)
   │       ├── generations (1:N; cada Etapa B; con parent_id)
   │       └── translations (1:N; una por generation + idioma)
   │
   ├── usage_daily (1:1 por día natural JST)
   │
   └── ai_usage_logs (1:N; metadatos de cada llamada a IA)
```

> Antes existía una tabla `guest_sessions` y columnas
> `owner_id`/`owner_type`/`guest_session_id`. Se eliminan: ya no
> aportan con Anonymous Auth (ver D-005).

---

## Tablas

### 1. `profiles`

Extiende `auth.users` con datos de aplicación. Para usuarios
anónimos se crea una fila mínima; los campos opcionales se rellenan
cuando se "convierten" en usuarios con email o Google.

| Columna        | Tipo                       | Notas                                   |
|----------------|----------------------------|-----------------------------------------|
| `id`           | uuid PK                    | = `auth.users.id`                       |
| `is_anonymous` | boolean not null           | copiado de `auth.users.is_anonymous`    |
| `display_name` | text null                  |                                         |
| `locale`       | text default `'ja'`        | código BCP-47                           |
| `plan`         | text default `'free'`      | check in (`'free'`, `'pro'` futuro)     |
| `created_at`   | timestamptz default now()  |                                         |
| `updated_at`   | timestamptz default now()  |                                         |

**RLS:**
- `select`, `update`: `auth.uid() = id`.
- `insert`: solo desde trigger tras signup (incluye anónimos).

---

### 2. `listings`

Un borrador creado por el usuario (registrado o anónimo).

| Columna                   | Tipo                          | Notas                                                  |
|---------------------------|-------------------------------|--------------------------------------------------------|
| `id`                      | uuid PK                       |                                                        |
| `user_id`                 | uuid not null                 | FK → `auth.users.id` on delete cascade                 |
| `status`                  | text default `'draft'`        | check in (`'draft'`, `'pending_deletion'`, `'orphan'`) |
| `marketplace_profile`     | text not null default `'generic'` | check in (`'generic'`, `'mercari'`, ...)            |
| `style`                   | text not null default `'standard'` | check in (`'standard'`, `'professional'`, `'friendly'`) |
| `form_data`               | jsonb not null default `'{}'`| entradas del usuario (brand, model, condition, ...)   |
| `detected_product`        | jsonb null                    | última respuesta de Etapa A confirmada por el usuario |
| `generation_id`           | uuid null                     | FK → `generations.id` (última vigente)                 |
| `language`                | text default `'ja'`           | idioma del listing                                     |
| `regenerations_count`     | int not null default 0        | cuenta regen del día; reset diario en JST              |
| `translations_today`      | int not null default 0        | traducciones del día; reset diario en JST              |
| `regen_reset_at`          | timestamptz not null          | próximo reset JST (00:00)                              |
| `deletion_requested_at`   | timestamptz null              | cuando pasó a `pending_deletion`                       |
| `created_at`              | timestamptz default now()     |                                                        |
| `updated_at`              | timestamptz default now()     |                                                        |

**Estados:**
- `draft` — estado normal.
- `pending_deletion` — el usuario pidió borrar; el barrido de
  Storage está en curso o pendiente.
- `orphan` — los archivos en Storage no se pudieron borrar; el
  mantenimiento futuro los limpia.

**RLS:**
- `select`, `insert`, `update`, `delete`: `auth.uid() = user_id`.

---

### 3. `listing_images`

Imágenes asociadas a un `listing`. El path en Storage sigue el
prefijo `${user_id}/${listing_id}/${order}.{ext}`.

| Columna         | Tipo                          | Notas                              |
|-----------------|-------------------------------|------------------------------------|
| `id`            | uuid PK                       |                                    |
| `listing_id`    | uuid not null                 | FK → `listings.id` on delete cascade |
| `user_id`       | uuid not null                 | desnormalizado para RLS simple     |
| `storage_path`  | text not null                 | path dentro del bucket privado     |
| `order_index`   | smallint not null             | 0..7                              |
| `width_px`      | int null                      | tras compresión cliente            |
| `height_px`     | int null                      | tras compresión cliente            |
| `bytes`         | int null                      | tras compresión cliente            |
| `mime`          | text null                     | `image/jpeg` o `image/webp`        |
| `created_at`    | timestamptz default now()     |                                    |

**RLS:**
- `select`, `insert`, `update`, `delete`: `auth.uid() = user_id`.

---

### 4. `analyses`

Resultado validado de Etapa A. Permite re-generar barato y dejar
historial.

| Columna            | Tipo                          | Notas                                  |
|--------------------|-------------------------------|----------------------------------------|
| `id`               | uuid PK                       |                                        |
| `listing_id`       | uuid not null                 | FK → `listings.id` cascade             |
| `user_id`          | uuid not null                 | desnormalizado para RLS                |
| `raw_response`     | jsonb null                    | depuración; sin PII                   |
| `detected_product` | jsonb not null                | esquema Zod validado                   |
| `confidence`       | jsonb not null                | {product, brand, model, condition}     |
| `image_storage_paths` | text[] not null            | paths de Storage usados                |
| `provider`         | text not null                 | 'gemini' / 'openrouter' / 'mock'       |
| `model`            | text not null                 | valor de `GEMINI_MODEL`/`OPENROUTER_MODEL` |
| `created_at`       | timestamptz default now()     |                                        |

**RLS:** `auth.uid() = user_id`.

> Decisión: `analyses` es **1:N** con `listings` para permitir
> historial de correcciones. El MVP usa siempre la última.

---

### 5. `generations`

Cada llamada a la Etapa B (título + descripción + keywords), ya
sea la inicial, una re-generación o una traducción (estas últimas
también se persisten aquí si la app decide tratarlas así; en el MVP
las traducciones van a `translations` para no mezclar concerns).

| Columna            | Tipo                          | Notas                                          |
|--------------------|-------------------------------|------------------------------------------------|
| `id`               | uuid PK                       |                                                |
| `listing_id`       | uuid not null                 | FK → `listings.id` cascade                     |
| `analysis_id`      | uuid not null                 | FK → `analyses.id`                             |
| `user_id`          | uuid not null                 | desnormalizado para RLS                        |
| `kind`             | text not null                 | check in (`'initial'`, `'regeneration'`)        |
| `target`           | text null                     | si `regeneration`: `'title'` / `'description'` / `'keywords'` / `'all'` |
| `style`            | text not null                 | estilo elegido                                 |
| `language`         | text not null                 | BCP-47                                         |
| `marketplace_profile` | text not null              | perfil aplicado                                |
| `title`            | text not null                 |                                                |
| `description`      | text not null                 |                                                |
| `keywords`         | text[] not null               |                                                |
| `provider`         | text not null                 |                                                |
| `model`            | text not null                 |                                                |
| `parent_id`        | uuid null                     | generación que se reemplazó (re-gen)           |
| `created_at`       | timestamptz default now()     |                                                |

**RLS:** `auth.uid() = user_id`.

> `regenerations_count` en `listings` se incrementa en cada fila
> con `kind = 'regeneration'`; se resetea a 0 cuando
> `regen_reset_at` <= now() y se actualiza el timestamp al
> próximo 00:00 JST.

---

### 6. `translations`

Traducciones a otros idiomas basadas en una `generation`.

| Columna        | Tipo                          | Notas                                  |
|----------------|-------------------------------|----------------------------------------|
| `id`           | uuid PK                       |                                        |
| `listing_id`   | uuid not null                 | FK cascade                             |
| `generation_id`| uuid not null                 | FK → `generations.id`                  |
| `user_id`      | uuid not null                 | desnormalizado para RLS                |
| `target_lang`  | text not null                 | BCP-47                                 |
| `title`        | text not null                 |                                        |
| `description`  | text not null                 |                                        |
| `keywords`     | text[] not null               |                                        |
| `provider`     | text not null                 |                                        |
| `model`        | text not null                 |                                        |
| `created_at`   | timestamptz default now()     |                                        |

**RLS:** `auth.uid() = user_id`.

---

### 7. `usage_daily`

Contador diario por `user_id` (registrado o anónimo).

| Columna            | Tipo                          | Notas                            |
|--------------------|-------------------------------|----------------------------------|
| `id`               | uuid PK                       |                                  |
| `user_id`          | uuid not null                 | FK → `auth.users(id)` cascade    |
| `day`              | date not null                 | calculado en JST                 |
| `generations_count`| int default 0                 | solo cuenta Etapas A             |
| `translations_count`| int default 0                | traducciones del día              |
| `updated_at`       | timestamptz default now()     |                                  |

**Índice único:**
- `unique (user_id, day)`.

**RLS:** `auth.uid() = user_id`.

---

### 8. `ai_usage_logs`

Log ligero de cada llamada a IA para control de costes.

| Columna              | Tipo                          | Notas                                       |
|----------------------|-------------------------------|---------------------------------------------|
| `id`                 | bigserial PK                  |                                             |
| `user_id`            | uuid not null                 | FK → `auth.users(id)` (incluso anónimos)    |
| `stage`              | text not null                 | `'analysis'` / `'generation'` / `'regeneration'` / `'translation'` |
| `provider`           | text not null                 |                                             |
| `model`              | text not null                 | valor leído de `GEMINI_MODEL`/`OPENROUTER_MODEL` |
| `images_count`       | int null                      | null en translation                          |
| `input_tokens_est`   | int null                      |                                             |
| `output_tokens_est`  | int null                      |                                             |
| `latency_ms`         | int not null                  |                                             |
| `status_code`        | int not null                  | 0 si error de red                           |
| `cost_estimate_jpy`  | numeric(10,4) null            |                                             |
| `is_fallback`        | boolean default false         |                                             |
| `created_at`         | timestamptz default now()     |                                             |

**RLS:**
- `select`: `auth.uid() = user_id`.
- `insert`: solo `service_role` (servidor).

> No se almacena el contenido del prompt ni de la respuesta en este
> log. Solo metadatos. El contenido vive en `analyses` /
> `generations` / `translations` cuando aplica.

---

## Tablas eliminadas (en esta revisión)

- **`guest_sessions`** — eliminada. Con Supabase Anonymous Auth la
  identidad ya está gestionada por `auth.users`; no se necesita una
  sesión paralela. (Ver D-005.)

> Cualquier futura necesidad de revocación de sesiones anónimas se
> cubre con las herramientas estándar de Supabase
> (`auth.admin.signOut`, expiración de tokens, etc.).

## Estados de borrado (sin atomicidad DB ↔ Storage)

El borrado de un borrador sigue un flujo de **estados** porque
PostgreSQL y Supabase Storage **no comparten una transacción
atómica**. El procedimiento está implementado en el endpoint
`DELETE /api/drafts/[id]` (ver `ARCHITECTURE.md`) y se resume así:

1. Validar propiedad: `user_id = auth.uid()`.
2. `UPDATE listings SET status = 'pending_deletion',
   deletion_requested_at = now() WHERE id = $1`.
3. Para cada `listing_images.storage_path`:
   - `storage.remove([path])` con reintentos (3 intentos, backoff
     exponencial).
   - Si falla, se registra en una tabla `storage_deletion_failures`
     (campos: `path`, `listing_id`, `last_error`, `attempts`,
     `next_retry_at`) y se continúa.
4. Si todos los archivos se borraron: `DELETE FROM listings WHERE
   id = $1` (cascade borra `listing_images`, `analyses`,
   `generations`, `translations`).
5. Si quedaron fallos: el registro queda en
   `pending_deletion` con entradas en `storage_deletion_failures`.

Una **tarea de mantenimiento** (fuera del MVP estricto,
documentada en `ROADMAP.md` como `MNT-001`) barre diariamente:

- `pending_deletion` con `deletion_requested_at` > 24 h → reintenta
  Storage y, si todo va bien, borra la fila.
- Tras N reintentos fallidos (N=5), marca el listing como
  `orphan` y lo deja en una vista administrativa para limpieza
  manual o script posterior.

### Nueva tabla auxiliar: `storage_deletion_failures`

| Columna         | Tipo                       | Notas                                   |
|-----------------|----------------------------|-----------------------------------------|
| `id`            | bigserial PK               |                                         |
| `listing_id`    | uuid not null              | FK → `listings.id` cascade              |
| `storage_path`  | text not null              | path que no se pudo borrar              |
| `attempts`      | int default 0              | número de intentos                      |
| `last_error`    | text null                  | último mensaje                          |
| `next_retry_at` | timestamptz null           | cuando reintentar                       |
| `created_at`    | timestamptz default now()  |                                         |
| `updated_at`    | timestamptz default now()  |                                         |

**RLS:** sin acceso desde el cliente. Solo `service_role`.

---

## Índices

- `listings(user_id, updated_at desc)` — historial.
- `listings(status, deletion_requested_at)` — barrido de huérfanos.
- `listing_images(listing_id, order_index)`.
- `listing_images(user_id)` — RLS eficiente.
- `analyses(listing_id, created_at desc)`.
- `generations(listing_id, created_at desc)`.
- `translations(generation_id, target_lang)`.
- `usage_daily(day)` — consultas de reset.
- `ai_usage_logs(created_at desc)` — métricas.
- `storage_deletion_failures(next_retry_at)` — barrido.

## Triggers

- `set_updated_at` en `listings`, `profiles`, `usage_daily`,
  `storage_deletion_failures`.
- `on_auth_user_created` crea fila en `profiles` (incluye
  anónimos).

## Migraciones

- `0001_init.sql` — tablas, tipos, índices.
- `0002_rls_policies.sql` — políticas por tabla.
- `0003_storage_bucket.sql` — bucket privado, políticas de Storage.
- `0004_triggers.sql` — `updated_at` y `profile` al signup.

## Consideraciones futuras (no se implementan en MVP)

- Tabla `subscriptions` cuando se activen pagos.
- Tabla `marketplace_accounts` cuando se hagan integraciones.
- Tabla `pricing_signals` cuando se implemente predicción de
  precios.
- Endpoint `DELETE /api/account` para que un usuario anónimo
  solicite el borrado total de sus datos (RGPD / APPI).
