<div align="center">

# MeruQuick

**From product photos to marketplace-ready listings.**

AI-assisted listing creation for the Japanese resale market.

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-007FFF?logo=mui&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white)
![Status](https://img.shields.io/badge/Status-Active%20development-0891B2)
![Tests](https://img.shields.io/badge/Tests-191%20reported-0e7490)

[Product](#product) · [Architecture](#system-architecture) · [AI pipeline](#ai-pipeline) · [Engineering](#engineering-decisions) · [Quality](#quality-and-release) · [Roadmap](#roadmap)

</div>

![MeruQuick product concept: photo input, structured AI analysis and listing draft](docs/assets/product-overview.svg)

> **Portfolio status:** SaaS application in active development. This documentation presents the previously documented architecture and the current redesign goals. The source code is not yet published in this repository. Illustrations are conceptual, not screenshots of the running application. The development assistant reports a suite of 191 tests; the latest results, live inference, billing and deployment have not been independently verified.

## Product

Creating listings for Japanese resale marketplaces often involves repetitive work: identifying products, describing their condition, writing concise titles and adapting content to platform conventions. MeruQuick is designed to bring these steps together in a structured AI-assisted workflow.

The seller retains control over every generated draft, reviews factual attributes and edits the final text before posting it.

<table>
<tr>
<td align="center" width="25%"><h2>02</h2><b>AI stages</b><br>Analyze · Generate</td>
<td align="center" width="25%"><h2>03</h2><b>Interface locales</b><br>日本語 · English · Español</td>
<td align="center" width="25%"><h2>03</h2><b>Target markets</b><br>Mercari · Yahoo! · Rakuma</td>
<td align="center" width="25%"><h2>04</h2><b>Logical layers</b><br>UI · Features · Server · Services</td>
</tr>
</table>

### Marketplace focus

| Marketplace | Product goal |
|---|---|
| **Mercari (メルカリ)** | Structured titles and descriptions adapted to marketplace constraints |
| **Yahoo! Flea Market (Yahoo!フリマ)** | Platform-specific listing preparation |
| **Rakuma (ラクマ)** | Marketplace profile; exact current coverage pending source review |

MeruQuick is independent and is not affiliated with these marketplaces. Automated posting, scraping and direct marketplace account integration are not claimed.

### Capability matrix

| Capability | Engineering purpose | Development status |
|---|---|---|
| Product photo analysis | Convert visual inputs into structured, editable attributes | Previously documented |
| Listing generation | Transform reviewed facts into marketplace-oriented copy | Previously documented |
| Marketplace profiles | Centralize output constraints | Previously documented |
| Draft management | Retain and revisit work | Previously documented |
| Regeneration | Refine generated output | Previously documented |
| Multilingual UI | Japanese, English and Spanish | Previously documented |
| Account and plan screens | Account and subscription-oriented experience | Routes documented; billing unverified |
| Responsive SaaS landing and shell | Rich interface previews and mobile navigation | Redesign in progress |

## User journey

![MeruQuick workflow illustration](docs/assets/workflow.svg)

```mermaid
flowchart LR
    A[Product photos] --> B[AI analysis]
    B --> C[Review facts]
    C --> D[Choose marketplace and options]
    D --> E[Generate draft]
    E --> F[Edit and review]
    F --> G[Save or copy]
    F -->|Regenerate| E
    classDef accent fill:#0e7490,stroke:#22d3ee,color:#fff;
    class B,E accent;
```

## Technology stack

| Technology | Layer | Responsibility |
|---|---|---|
| Next.js App Router | Application | Pages, layouts, server route handlers |
| React | Frontend | Interactive components and state |
| TypeScript | Shared | Typed contracts and compile-time checks |
| Material UI | Presentation | Components and visual design system |
| React Hook Form | Frontend | Form state and validation integration |
| Zod | Validation | Runtime schemas for inputs and structured outputs |
| Framer Motion | Presentation | Interaction and animation transitions |
| Supabase | Data / identity | Database and authentication integration |
| Gemini | AI services | Multimodal analysis and generation |
| OpenRouter | AI services | Alternative AI provider integration |
| Vitest | Quality | Automated tests |
| pnpm | Tooling | Dependencies and development scripts |
| Git / GitHub | Engineering | Source control, branch-based development |

Stack inventory follows the previously prepared project documentation; exact versions and active dependencies remain subject to source review.

## System architecture

Logical architecture; not a generated dependency graph or a production deployment topology.

```mermaid
flowchart TB
    U[Seller / Browser] --> UI
    subgraph Presentation
      UI[Next.js + React + MUI]
      UI --> L[Landing and application shell]
      UI --> G[Generator]
      UI --> D[Drafts / Account]
      UI --> I[JA / EN / ES resources]
    end
    subgraph Features
      G --> F[Analyze / Generate / Regenerate]
      D --> DS[Draft and session workflows]
    end
    subgraph Server
      F --> API[Next.js route handlers]
      API --> V[Zod validation]
      V --> P[AI provider abstraction]
      V --> M[Marketplace schemas and rules]
    end
    subgraph Services
      P --> GEM[Gemini]
      P --> OR[OpenRouter]
      DS --> SUP[Supabase]
    end
    classDef accent fill:#12365c,stroke:#22d3ee,color:#fff;
    class API,V,P,F accent;
```

### Source organization

| Area | Responsibility |
|---|---|
| `src/app/` | App Router pages, layouts and route handlers |
| `src/app/api/` | Server API boundaries |
| `src/features/` | Feature-specific interface and workflows |
| `src/server/` | Server-side application logic |
| `src/schemas/` | Runtime data contracts |
| `src/lib/draft/` | Draft domain utilities |
| `src/lib/generator/` | Generation logic |
| `src/lib/images/` | Image utilities |
| `src/lib/marketplaces/` | Marketplace profiles and constraints |
| `src/lib/supabase/` | Supabase integration |

The current source tree will be the definitive reference. Known application routes include `/`, `/generator`, `/drafts`, `/account`, `/plan`, `/login` and `/signup`; exact routing and access requirements are pending verification.

## AI pipeline

The two-stage design separates product facts from listing copy. This enables the seller to review image-derived attributes before requesting text generation and gives each stage its own validation boundary.

```mermaid
sequenceDiagram
    actor S as Seller
    participant UI as Generator
    participant API as Server route handler
    participant V as Schema validation
    participant AI as Provider
    S->>UI: Select product images
    UI->>API: Analyze request
    API->>V: Validate input
    API->>AI: Analyze photo and context
    AI-->>API: Structured attributes
    API->>V: Validate response
    API-->>UI: Editable product facts
    S->>UI: Review facts and choose marketplace
    UI->>API: Generate request
    API->>AI: Request structured draft
    AI-->>API: Title and listing content
    API->>V: Validate response
    API-->>UI: Editable marketplace draft
    S->>UI: Review, save or copy
```

### Provider abstraction

Previously documented components include an AIProvider interface, providerFactory, mock implementations, Gemini and OpenRouter integrations. The architectural purpose is to isolate external provider concerns from the generator interface and make test doubles possible. Current model IDs and fallback behavior require verification.

```mermaid
flowchart TB
    A[Analysis / generation use cases] --> B[Provider contract]
    B --> C[Provider factory]
    C --> D[Gemini adapter]
    C --> E[OpenRouter adapter]
    C --> F[Mock provider for tests]
    D --> G[Structured output]
    E --> G
    F --> G
    G --> H[Schema validation]
```

### Illustrative listing transformation

The following example is synthetic and does not represent an observed AI response.

| Product facts | Example listing draft |
|---|---|
| Black wireless headphones | ワイヤレスヘッドホン ブラック |
| Condition: seller confirms light wear | 使用に伴う小さな傷があります。 |
| Accessories: charging cable | 付属品：充電ケーブル |
| Unknown battery health | バッテリーの状態は未確認です。 |

The system must not present uncertain attributes, authenticity, compatibility or product condition as verified facts. Exact marketplace constraints are defined by the current schemas; the visual example is not a compliance guarantee.

## Engineering decisions

| Decision | Why it matters |
|---|---|
| Layered application | Separates presentation from domain and provider logic |
| Two-stage AI workflow | Distinguishes observed attributes from sales copy |
| Runtime validation | Handles malformed or unexpected AI responses |
| Provider abstraction | Reduces coupling to one inference service |
| Marketplace-specific profiles | Avoids duplicating platform rules across UI components |
| Draft-first workflow | Keeps the user in control |
| Multilingual resources | Supports Japanese-market users and international sellers |
| Protected feature boundaries | Limits redesign regressions in generator and server logic |

### Presentation versus domain

```mermaid
flowchart LR
    subgraph Change_scope[Current redesign scope]
        L[Landing]
        H[AppHeader]
        N[MobileNav]
        I[Locale copy]
    end
    subgraph Protected[Protected application logic]
        F[Features and generator]
        S[Server and API]
        Z[Schemas]
        D[Drafts / images / marketplaces / Supabase]
    end
    L --> F
    H --> F
    N --> F
    F --> S
    S --> Z
    S --> D
```

The local redesign branch is `redesign/rollway`; publication to `main` is pending. The redesign is intended to preserve existing generator behavior and translations while improving responsive layout, typography, contrast, interface mockups and motion. No final visual similarity score is claimed.

## Data and security

Supabase integration and server-side schema validation form part of the documented architecture. Production readiness requires verification of authentication, user ownership, Row Level Security, request and image size limits, rate limiting, secret handling, usage controls and retention policies.

```mermaid
flowchart LR
    U[User] --> A[Authentication and session boundary]
    A --> B[Server-side access checks]
    B --> C[User-scoped drafts]
    B --> D[Validated AI requests]
    K[Server-only provider secrets] --> D
    D --> P[External AI provider]
```

This diagram is a security design objective, not evidence that all controls are implemented or independently audited.

## Quality and release

| Verification area | Status |
|---|---|
| Automated test suite | 191 tests reported by the development assistant; execution results pending source verification |
| Generator and draft workflows | Current regression results pending |
| TypeScript and lint | Latest redesign checks pending |
| Responsive desktop and mobile | Visual validation pending |
| Live AI integration | Current provider validation pending |
| Clean installation | Pending source publication |
| CI/CD and production deployment | Not verified |

### Local development

Once the application source is published, use the following development workflow (commands supplied by the development assistant):

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. The generator is available at `/generator`.

The supplied architecture includes a `MockProvider` fallback for exploring the interface without paid AI credentials. Verify the actual fallback configuration before deploying a public demo; simulated output must be identified as such. Live AI integration requires the relevant provider credentials. Supabase-dependent flows may require additional setup.

### Release checks

The development assistant reports a suite of 191 tests. Planned final checks (verify against the actual package scripts):

```bash
pnpm typecheck
pnpm test
pnpm lint
```

Routine automated tests should use mock providers and avoid unintended paid inference. Exact environment variables, dependency versions and clean installation results will be confirmed from the published source.

### Optional hosted demo

Vercel is a candidate deployment target for the Next.js application. A future demo can use the verified mock provider without exposing private AI keys. No hosted URL has been published yet. Keep real provider credentials in server-side environment settings and configure appropriate abuse controls before enabling paid inference.

## Roadmap

```mermaid
flowchart LR
    A[Core generator] --> B[Marketplace and drafts]
    B --> C[AI provider integration]
    C --> D[Premium SaaS redesign]
    D --> E[Release validation]
    E --> F[Secure deployment]
    F --> G[Commercial readiness]
    classDef active fill:#0e7490,stroke:#22d3ee,color:#fff;
    class D active;
```

| Milestone | Status |
|---|---|
| Core generator, draft features, marketplace profiles | Previously documented |
| AI provider abstraction and multilingual UI | Previously documented |
| SaaS landing and responsive application shell | Active redesign |
| Final regression checks and actual screenshots | Pending; capture the redesigned panoramic Hero and /generator on desktop and mobile |
| Source release and reproducible setup | Pending |
| Secure hosting and deployment automation | Pending |
| Subscription billing and production usage controls | Planned / unverified |

## Author

Developed as a personal software engineering and SaaS product project by [Dieg0GM](https://github.com/Dieg0GM).

Third-party names and trademarks belong to their respective owners. Licensing and third-party notices will be finalized before source distribution. This documentation does not imply commercial availability or marketplace affiliation.
