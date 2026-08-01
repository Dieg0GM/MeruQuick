# MeruQuick — Design System

> Identidad visual de MeruQuick. Tokens, primitives y reglas
> compositivas. Decidido en la **Fase 2.5 — UX/UI Refinement** y
> congelado para que cualquier pantalla nueva herede estas
> decisiones sin renegociarlas.

Inspiraciones (no se copia nada; solo se absorbe la sensación de
**espacio, tipografía y consistencia**):

- Linear
- Notion
- Arc Browser
- Raycast
- ChatGPT
- Vercel Dashboard
- Stripe Dashboard

**No** se parece a Mercari. No se usa el rojo Mercari en ningún
lugar; la identidad es **indigo + neutros cool**.

---

## 1. Principios

1. **Una sola identidad de color.** Un primario saturado (indigo)
   y un acento violeta. Todo lo semántico se construye sobre la
   misma escala de grises.
2. **Espacio antes que decoración.** La jerarquía viene del
   espacio y la tipografía, no de sombras, gradientes o borders
   gruesos.
3. **Mobile-first real.** El layout de móvil no es el de escritorio
   reducido; reorganiza y reordena. Los CTAs son full-width en
   móvil, no centrados con margen.
4. **Tokens, no valores sueltos.** Ningún color, radio, sombra o
   duración vive inline en un componente. Todo se referencia desde
   el theme o `designTokens`.
5. **Estados visibles.** Hover, focus, pressed, loading, empty,
   error y success tienen su lugar en el sistema. No se improvisa
   estado a estado.

---

## 2. Tokens

Todos los tokens viven en `src/styles/theme.ts` y se exportan
desde `designTokens`. Cualquier valor nuevo debe añadirse primero
al theme, no a un componente.

### 2.1 Paleta

#### Neutros (cool gray)

| Token | Hex | Uso |
| --- | --- | --- |
| `gray.0` | `#FFFFFF` | Paper, inputs, botones filled |
| `gray.25` | `#FAFAFB` | Background default |
| `gray.50` | `#F4F5F7` | Chips neutrales, hover de surface |
| `gray.100` | `#ECEDF0` | Skeletons, dividers suaves |
| `gray.200` | `#E1E3E8` | Borders |
| `gray.300` | `#CFD2DA` | Border hover |
| `gray.400` | `#A4A8B3` | Texto disabled |
| `gray.500` | `#787C89` | Iconos muted |
| `gray.600` | `#5B6172` | Texto secundario |
| `gray.700` | `#3F4453` | Texto fuerte secundario |
| `gray.800` | `#23262F` | Texto casi-primario |
| `gray.900` | `#0B0B12` | Texto primario |

#### Primario (indigo)

| Token | Hex | Uso |
| --- | --- | --- |
| `indigo.50` | `#EEF0FE` | Background de chips, soft focus |
| `indigo.100` | `#E0E3FD` | Selección, hover primary |
| `indigo.200` | `#C6CBFB` | Border de outlined primary |
| `indigo.400` | `#7C84F0` | Light variant |
| `indigo.500` | `#5E66E9` | Focus ring border |
| `indigo.600` | `#4F46E5` | **Primary default** |
| `indigo.700` | `#4338CA` | Hover contained primary |
| `indigo.800` | `#3730A3` | Active/pressed |

#### Acento (violet)

| Token | Hex | Uso |
| --- | --- | --- |
| `violet.50` | `#F5F1FE` | Soft background |
| `violet.100` | `#EDE5FD` | Selection hover |
| `violet.500` | `#8B5CF6` | Light |
| `violet.600` | `#7C3AED` | **Secondary / accent** |

#### Semánticos

- `success` → `emerald.500` (#10B981) — fondo `emerald.50`
- `warning` → `amber.500` (#F59E0B) — fondo `amber.50`
- `error` → `red.500` (#EF4444) — fondo `red.50`
- `info` → `indigo.500` (alias del primary)

Los semánticos se usan en alertas, badges, contadores y toasts.
**Nunca** se usan como decoración de página.

### 2.2 Tipografía

Familia: Geist Sans (variable). Stack de fallback con
Hiragino/Yu Gothic/Meiryo para japonés.

| Token | Tamaño | Uso |
| --- | --- | --- |
| `h1` | 2.25 → 2.75 → 3.25rem | Hero, page title |
| `h2` | 1.75 → 2rem | Section title |
| `h3` | 1.375rem | Section card title |
| `h4` | 1.125rem | Card title, field group |
| `h5` | 1rem | Subtítulo inline |
| `h6` | 0.875rem (uppercase) | Eyebrow pequeño |
| `body1` | 1rem | Texto principal |
| `body2` | 0.875rem | Texto secundario |
| `caption` | 0.75rem | Metadata, helper text |
| `overline` | 0.6875rem (uppercase) | Etiquetas, eyebrows |
| `button` | 0.875rem (weight 600) | Texto de botón |

**Reglas:**

- `letter-spacing` negativo (-0.02 a -0.035em) en headings grandes
  y primary CTAs.
- `line-height` 1.15–1.3 en headings, 1.5–1.6 en body, 1.45 en
  caption.
- `font-variant-numeric: tabular-nums` en cualquier contador o
  cifra (límites, precios).
- `font-feature-settings: "cv11", "ss01"` activo globalmente
  (formas más limpias de "i", "l", "1", etc.).

### 2.3 Espaciado

Escala de 8px. Aplicada por `theme.spacing(n) → n*8px` y por
`gap`/`p`/`m` directos.

- `0.5` = 4px
- `1` = 8px
- `1.5` = 12px
- `2` = 16px
- `3` = 24px
- `4` = 32px
- `5` = 40px
- `6` = 48px

Container:

- Móvil (xs/sm): 16px horizontal, 32–48px vertical
- Tablet/Desktop (md+): 24–32px horizontal, 48–64px vertical

### 2.4 Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `xs` | 4 | Tags pequeños, dot |
| `sm` | 6 | Tooltip |
| `md` | 8 | Inputs, IconBadge sm |
| `lg` | 10 | Botones, IconBadge md |
| `xl` | 12 | Cards, IconBadge lg |
| `2xl` | 14 | Section card |
| `3xl` | 16 | Section grande |
| `4xl` | 20 | Hero blocks |
| `6xl` | 24 | Marketing surfaces |
| `pill` | 999 | Botones pill, chips, badges |

### 2.5 Sombras

Sutiles. La jerarquía viene del espacio, no de la sombra.

| Token | Uso |
| --- | --- |
| `xs` | Border visual apenas levantado |
| `sm` | Card hover ligero |
| `md` | Card elevado (modal-lite) |
| `lg` | Card grande en marketing |
| `xl` | Hero overlay |
| `ringPrimary` | Focus visible de inputs y CTAs |
| `ringError` | Focus visible de inputs en error |

### 2.6 Motion

| Token | Duración | Uso |
| --- | --- | --- |
| `durationFast` | 120ms | Hover, focus, color change |
| `durationBase` | 200ms | Transición general |
| `durationSlow` | 320ms | Page transitions (futuro) |

Curvas:

- `easingStandard` — `cubic-bezier(0.4, 0, 0.2, 1)` (entrada + salida)
- `easingDecelerate` — `cubic-bezier(0.16, 1, 0.3, 1)` (sólo salida)
- `easingAccelerate` — `cubic-bezier(0.7, 0, 0.84, 0)` (sólo entrada)

**Regla:** todas las transiciones interactivas son `durationFast`
con `easingStandard`. El usuario no debe esperar a que un botón
reaccione.

`prefers-reduced-motion: reduce` desactiva todas las animaciones
(véase `globals.css`).

---

## 3. Primitives reutilizables

Todos viven en `src/components/common/`. Cualquier pantalla nueva
**debe** componerse con estos antes de bajar a HTML/MUI directo.

### 3.1 `<Section>`

Superficie estándar con borde sutil, padding consistente y slot
opcional para eyebrow + título + descripción + actions.

- `density: "compact" | "comfortable" | "spacious"`
- `flush`: quita el padding superior si la página ya proporcionó
  espacio.
- `eyebrow`, `title`, `description`, `actions`.

**Regla:** una página se compone de `<Section>` apilados. No se
usan `Card` sueltos para agrupar contenido (los `Card` solo para
listados y detalle).

### 3.2 `<PageHeader>`

Cabecera estándar de página. Eyebrow + título h1 + descripción +
slot de acciones. En móvil las acciones bajan debajo del título
a ancho completo.

### 3.3 `<IconBadge>`

Contenedor cuadrado o círculo para un único icono. Tonos:
`neutral`, `primary`, `violet`, `success`, `warning`, `error`.
Tamaños: `sm` (28), `md` (40), `lg` (56). `aria-hidden` siempre.

### 3.4 `<FeatureItem>` + `<FeatureGrid>`

Para listas de features (landing, sección "Lo que prometemos").
Combina `IconBadge` + título + descripción. `FeatureGrid` aplica
un grid responsive.

### 3.5 `<EmptyState>`

Estado vacío estandarizado. Icono, título, descripción y acción
opcional. Usado en `Drafts`, `Account` y como "todavía no hay X"
en el generador.

### 3.6 `<LoadingState>` + `<Skeleton>`

- `LoadingState`: spinner inline con label, `role="status"` y
  `aria-live="polite"`.
- `Skeleton`: bloque animado con gradiente suave. Para listas
  futuras (no usado todavía pero disponible).

### 3.7 `<ErrorState>`

Alert de MUI con título opcional + botón "Retry". Usado en el
generador.

### 3.8 `<CopyButton>`

Botón de copia con feedback "Copied". Estado de éxito cambia el
icono a check y el color a `success`.

### 3.9 `<LanguageSwitcher>`

Selector compacto pill. Icono en `xs`, label en `sm+`. Solo se
usan los 3 locales soportados.

### 3.10 `<HeroBackground>` (H3.5-B)

Capa decorativa para el hero oscuro. Solo CSS + un único SVG
inline. Sin red, sin imágenes externas, sin GIF.

Capas (de abajo a arriba):

1. Gradiente base `night.900 → night.800 → night.900`.
2. Dos blobs de `glow.indigo` y `glow.violet` (top-left, top-right).
3. Acento `glow.cyan` (bottom-center, sutil).
4. Wireframe de tarjetas de producto (solo `md+`, opacidad 0.16).
5. Cuadrícula punteada enmascarada (alpha 0.08, 26 px).
6. Ruido procedural (alpha 0.04, `feTurbulence`).
7. Highlight superior `inset 0 1px 0 rgba(255,255,255,0.05)`.

Reglas:

- Toda la jerarquía visual es `aria-hidden`.
- Sin nuevas dependencias. Sin `<img>`, sin fetch.
- Sin `prefers-reduced-motion` específico: la capa no se mueve.

### 3.11 `<HeroDemo>` + `<HeroDemoStepView>` (H3.5-B)

Panel blanco sobre el hero oscuro que cicla 8 pasos
representando el flujo real del generador. Datos hard-coded en
`src/lib/landing/heroDemoScript.ts` (`HERO_DEMO_SEQUENCE`).

Reglas:

- El panel **no** consume la API real. Es decorativo.
- 8 pasos: foto, análisis, marca, modelo, estado, título,
  descripción, listo. Cada paso entra/sale con `motion`
  (`durationStep = 360 ms`, `easingDemo`).
- El ciclo completo dura `durationCycle = 2400 ms` por paso.
- Respeta `prefers-reduced-motion: reduce`: en ese caso, el
  panel se congela en el paso 1 y no se inicia ningún `setTimeout`.
- `aria-hidden` en el panel. La landing expone un resumen
  textual equivalente en el copy del hero.
- El stepper inferior muestra el progreso con 8 líneas; el
  segmento activo usa `primary.main`, los demás `grey.200`.
- Sin layout shift: `minHeight` fijo en `xs` y `sm+`.

### 3.12 `<SectionEyebrow>` (H3.5-B)

Pequeño primitive para el eyebrow de las secciones del landing.
Acepta `tone: "light" | "dark"`. El modo "dark" pinta el
eyebrow y la línea decorativa en tonos lavanda
(`rgba(165, 180, 252, …)`) sobre el hero oscuro.

### 3.13 `<ScrollAnchorLink>` (H3.5-B)

Botón que hace scroll suave a un `id` de la página. Usado por
el CTA secundario del hero ("使い方を見る" → `#demo`). En
`prefers-reduced-motion: reduce` usa `behavior: "auto"`.

---

## 4. Iconografía

**Un solo paquete:** `@mui/icons-material` (Material Rounded).
Reglas:

- Tamaño por defecto: el del IconBadge (16, 20, 28).
- Color: `currentColor`. No se aplica color inline; se hereda del
  contexto (`text.secondary`, `primary.main`, etc.).
- `aria-hidden` cuando el icono es decorativo.
- Para acciones puramente visuales sin label visible, usar
  `Tooltip` + `aria-label` en el `IconButton`.

Nunca mezclar librerías (Lucide, Heroicons, etc.). Si se necesita
un icono que no existe, se documenta en `DESIGN_SYSTEM.md` y se
añade a `@mui/icons-material`.

---

## 5. Estados

| Estado | Cómo se ve | Implementación |
| --- | --- | --- |
| **Default** | Border `divider`, fondo `background.paper` | `Section`, `Card` |
| **Hover** | Border `grey.300`, fondo `grey.50` o sombra `sm` | Botones, Cards, IconButton |
| **Focus** | Ring `ringPrimary` (3px indigo.16) | Inputs, Buttons |
| **Pressed** | Fondo `indigo.800` | Buttons `contained` |
| **Disabled** | Texto `grey.400`, sin fondo | global |
| **Loading** | Spinner inline o skeleton | `LoadingState`, `Skeleton` |
| **Empty** | IconBadge + título + descripción + CTA | `EmptyState` |
| **Error** | Alert `red.50` con ring en inputs | `ErrorState` + `MuiAlert` |
| **Success** | Alert `emerald.50`, icono check | `MuiAlert severity="success"` |

---

## 6. Layout responsive

### Breakpoints (MUI estándar)

- `xs`: 0–600px (móvil)
- `sm`: 600–900px (móvil grande / phablet)
- `md`: 900–1200px (tablet / escritorio pequeño)
- `lg`: 1200–1536px (escritorio)
- `xl`: 1536px+ (escritorio grande)

### Reglas de composición

1. **Móvil primero.** El layout debe funcionar a 360px sin scroll
   horizontal.
2. **CTAs full-width en móvil**, no centrados. Botones en grid
   horizontal solo a partir de `sm`.
3. **Grid de 2 columnas en `md`** para: Generator
   (Inputs | Resultado), Plan (Free | Pro), Feature grid
   (3 columnas en `md`).
4. **MobileNav fija abajo** en `< md`. Reserva 80px de padding
   inferior en `PageContainer` para que el contenido no se tape.
5. **Sin scroll horizontal** en ningún breakpoint. `overflow-x:
   hidden` en `html` y `body`.

### Ejemplos de reorganización móvil → escritorio

| Página | Móvil | Desktop |
| --- | --- | --- |
| Landing | Stack vertical, hero apilado | Hero full, features en 3 cols, CTA final a 2/3 de ancho |
| Generator | 1 col: Photos → Form → Resultado | 2 cols: Photos + Form | Análisis + Listing |
| Plan | 1 col, cards apiladas | 2 cols lado a lado |
| Account | 1 col | 1 col (más estrecha, `md` maxWidth) |
| Auth | 1 col centrada | 1 col centrada, max `sm` |

---

## 7. Accesibilidad

- **Contraste mínimo AA** en todos los textos: `#0B0B12` sobre
  `#FAFAFB` = 17.5:1. Texto secundario `#5B6172` sobre `#FFFFFF`
  = 7.0:1.
- **Focus visible** siempre. El outline global en
  `globals.css` se complementa con el `ringPrimary` en componentes
  MUI.
- **Touch targets ≥ 40px** en móvil (IconButton size `small` = 32px
  se reserva para acciones inline no críticas; primarias son 44px
  o más).
- **Roles ARIA** en componentes interactivos no estándar
  (`role="status"`, `role="alert"`, `aria-hidden` en iconos
  decorativos).
- **Reduced motion** respetado: `prefers-reduced-motion: reduce`
  desactiva animaciones y transiciones largas.

---

## 8. Lo que NO se hace

- ❌ Rojo Mercari ni colores que recuerden a Mercari.
- ❌ Sombras pronunciadas estilo "drop shadow" marketing.
- ❌ Gradientes en el cuerpo de la página (solo en hero y CTA final).
- ❌ Mezclar librerías de iconos.
- ❌ Valores hex/rgba/px inline en componentes. Tokens primero.
- ❌ Texto en mayúsculas fuera de `overline` o `h6`.
- ❌ CTA secundario con `variant="text"` sin razón (usar
  `outlined` para acciones destructivas o de bajo énfasis).
- ❌ Animaciones > 320ms. Sensación de respuesta inmediata.
- ❌ Estilos mobile-first rotos: nada de CTAs a media pantalla en
  móvil.

---

## 9. Hero nocturno (H3.5-B)

> Zona acotada donde se invierten los valores: fondo oscuro,
> texto claro, acentos de glow. Se aplica **únicamente** al hero
> y al teaser de AI Cover Designer. El resto de la app sigue en
> modo claro con `gray.0–900` + `indigo.*` + `violet.*`.

### 9.1 Paleta nocturna (hero only)

| Token | Hex | Uso |
| --- | --- | --- |
| `night.900` | `#0A0B1E` | Fondo base del hero |
| `night.800` | `#0E1124` | Capa intermedia del gradiente |
| `night.700` | `#141833` | Resplandor lejano (radial) |
| `night.600` | `#1B2046` | Aurora secundaria |

> **Regla dura:** `night.*` no se usa fuera del hero y del teaser
> de Cover Designer. Si un componente en otra página necesita
> oscurecer, se documenta como nueva decisión (D-…).

### 9.2 Glow (rgba, hero only)

| Token | Valor | Uso |
| --- | --- | --- |
| `glow.indigo` | `rgba(79, 70, 229, 0.45)` | Blob principal top-left |
| `glow.violet` | `rgba(124, 58, 237, 0.42)` | Blob principal top-right |
| `glow.cyan` | `rgba(34, 211, 238, 0.28)` | Acento frío bottom-center |
| `glow.lavender` | `rgba(165, 180, 252, 0.32)` | Acento lavanda en eyebrow y label |

`glow.*` vive en `designTokens.glow` y se referencia como
`designTokens.glow.indigo`, etc.

### 9.3 Panel demo (superficie clara sobre el hero)

| Token | Valor | Uso |
| --- | --- | --- |
| `panel.0` | `#FFFFFF` | Tarjeta demo principal |
| `panel.50` | `#F8F9FC` | Capa secundaria interna (chips, miniaturas) |
| `panel.line` | `rgba(15, 18, 36, 0.06)` | Borde 1px sutil |
| `radius.panel` | `18` | Radio del panel demo |
| `radius.hero` | `28` | Radio del contenedor del hero |

> `panel.0/50` no se exponen como tokens del `theme.palette`
> porque son hero-only. Se referencian directamente desde el
> código del panel (`background.paper`, `grey.50`).

### 9.4 Sombras (hero only)

| Token | Valor | Uso |
| --- | --- | --- |
| `shadow.heroGlow` | `0 30px 80px -30px rgba(8,10,28,0.55), 0 8px 20px -8px rgba(8,10,28,0.40)` | Sombra exterior del panel demo |
| `shadow.heroInset` | `inset 0 1px 0 rgba(255, 255, 255, 0.06)` | Highlight interno del hero |
| `shadow.floating` | `0 8px 24px -10px rgba(8, 10, 28, 0.45)` | Sombra de los badges flotantes del demo |

### 9.5 Motion del demo (hero only)

| Token | Valor | Uso |
| --- | --- | --- |
| `motion.durationCycle` | `2400` ms | Duración de cada paso del ciclo |
| `motion.durationStep` | `360` ms | Transición entre dos pasos |
| `motion.easingDemo` | `cubic-bezier(0.22, 1, 0.36, 1)` | Ease-out "premium" |

> **Regla:** ningún `duration*` de la app supera 400 ms fuera
> del ciclo del hero. La excepción vive solo dentro del demo.

### 9.6 Contraste y accesibilidad

- Texto blanco (`#FFFFFF`) sobre `night.900` = **17:1** (AAA).
- Texto secundario `rgba(255,255,255,0.78)` sobre `night.900` =
  **13:1** (AAA).
- Eyebrow lavanda (`#A5B4FC`) sobre `night.900` = **8.5:1** (AAA).
- `prefers-reduced-motion: reduce` congela el demo en el paso 1.
- Todo el hero es `aria-hidden` excepto el `<h1>`, los `<Button>`
  y el texto de CTAs / beneficios.
- Foco visible: el ring de MUI (`ringPrimary`, 3px indigo 16%) es
  visible sobre el fondo oscuro sin ajuste adicional.

### 9.7 Composición

- El hero es una `Box` con `borderRadius: radiusHero`,
  `position: relative` y `isolation: isolate`. `HeroBackground`
  vive como `position: absolute; inset: 0` con sus capas
  decorativas.
- El contenido del hero usa `display: grid` con dos columnas
  en `md+` y stack en `xs` (sin `md-down` invertido).
- El panel demo vive a la derecha (md+) o debajo (xs) y tiene
  `minHeight` fijo para evitar layout shift.

---

## 9. Cómo añadir un componente nuevo

1. ¿Existe ya un primitive que cubra el caso? Revisar
   `src/components/common/`. Si no, sigue.
2. ¿Necesita un token nuevo (color, radio, sombra)? Añadirlo a
   `theme.ts` y `designTokens` con un nombre semántico.
3. Componer con `<Section>` / `<PageHeader>` / `<IconBadge>` antes
   de bajar a MUI directo.
4. Si introduce una decisión visual reusable, documentarla en este
   archivo.
5. Tests: el componente debe tener al menos un test de render y
   uno de estado interactivo.
