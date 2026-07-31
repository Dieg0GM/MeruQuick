# メルQuick / MeruQuick

> Generador de listings para marketplaces japoneses impulsado por IA multimodal.
> MVP en construcción. Esta es la **Fase 2.5: UX/UI Refinement**.

## Resumen

MeruQuick ayuda a vendedores frecuentes y profesionales de marketplaces
japoneses a crear publicaciones de venta optimizadas (título, descripción,
palabras clave) a partir de fotografías de un producto, principalmente en
japonés.

El MVP **no** publica directamente en marketplaces: ayuda a preparar el
contenido y copiarlo manualmente. Ver [`ROADMAP.md`](./ROADMAP.md) para
integraciones futuras.

## Estado actual

- **Fase:** 2.5 — UX/UI Refinement (cerrada, pendiente aprobación).
- **Lógica de negocio:** intacta desde la Fase 2 (generador con
  `MockProvider`, persistencia en `localStorage`).
- **Próximo paso:** aprobar la Fase 2.5 y comenzar la Fase 3
  (IA real con `GeminiProvider` y `OpenRouterProvider`).

Ver [`HANDOFF.md`](./HANDOFF.md) para el detalle completo del estado.

## Stack

| Capa            | Tecnología                                          |
|-----------------|-----------------------------------------------------|
| Frontend / SSR  | Next.js 16 (App Router) + React 19                  |
| Lenguaje        | TypeScript (modo estricto)                          |
| UI              | MUI v9 + Design System propio (ver `DESIGN_SYSTEM.md`) |
| Formularios     | React Hook Form + Zod                               |
| Backend         | Next.js Route Handlers (server-only)                |
| Base de datos   | Supabase (PostgreSQL) — Fase 4                      |
| Auth            | Supabase Auth (email + Google; LINE preparado)      |
| Storage         | Supabase Storage — Fase 4                           |
| IA              | Proveedor abstracto (Gemini, OpenRouter, ...)       |
| Tests           | Vitest + Testing Library                            |
| Calidad         | ESLint + Prettier + tsc estricto                    |

## Documentación

| Documento                                | Propósito                                            |
|------------------------------------------|------------------------------------------------------|
| [`README.md`](./README.md)               | Este archivo. Punto de entrada.                      |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md)   | Arquitectura técnica, capas, flujos y contratos.     |
| [`ROADMAP.md`](./ROADMAP.md)             | Fases, alcance y funciones excluidas del MVP.        |
| [`HANDOFF.md`](./HANDOFF.md)             | Estado del proyecto, qué funciona, qué falta.        |
| [`DECISIONS.md`](./DECISIONS.md)         | Decisiones técnicas adoptadas y su motivo.           |
| [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) | Tokens, primitives, paleta, tipografía y motion.     |
| [`.env.example`](./.env.example)         | Variables de entorno necesarias (sin secretos).      |
| [`docs/data-model.md`](./docs/data-model.md)     | Modelo de datos inicial (tablas, RLS, relaciones). |
| [`docs/schemas/ai-response.schema.md`](./docs/schemas/ai-response.schema.md) | Esquema JSON validado de respuesta de IA. |
| [`docs/phase-plan.md`](./docs/phase-plan.md)     | Plan detallado de las fases 1 a 6.                |

## Cómo ejecutar

```bash
pnpm install
pnpm dev
# http://localhost:3000
```

## Cómo comprobar

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Licencia

Privado / propietario. Todos los derechos reservados.
