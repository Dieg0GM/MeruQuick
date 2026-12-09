# MeruQuick

![MeruQuick — Japanese SaaS landing page and AI listing studio](docs/assets/meruquick-hero.png)

*Actual screenshot of the redesigned landing page (Japanese locale); the embedded studio preview illustrates the product workflow.*

**Less time writing listings. More time selling.**

MeruQuick is an AI-assisted workspace designed for the Japanese resale market. Start with a product photo, review the details extracted by AI, and turn them into an editable listing for your preferred marketplace.

[Explore the experience](#the-experience) · [Try locally](#try-it-locally) · [Engineering handbook](docs/ENGINEERING.md)

> **Development preview** — The redesigned application is being prepared for source publication. The cover shows the redesigned local landing page. Example listing content is illustrative.

<table><tr><td width="33%"><h2>191</h2>Reported automated tests</td><td width="33%"><h2>03</h2>Interface languages</td><td width="34%"><h2>04</h2>Architecture layers</td></tr></table>

## The experience

![Animated listing pipeline](docs/assets/listing-pipeline.svg)



### 01 — Start with what you have

Upload photos of an item instead of beginning with an empty description field. The AI analysis stage is designed to return structured product attributes that can be reviewed and corrected.

### 02 — Keep the facts under your control

A model may recognize a category or a color, but it cannot reliably establish every detail about an item. The seller reviews the proposed attributes and supplies missing information before creating the listing.

### 03 — Create a draft for the marketplace

Select a marketplace, adjust the generation options and prepare the title and description. Review the final text before copying or saving the draft.

<table>
<tr>
<td width="42%" valign="top">
<b>FROM / Product information</b>
<br><br>
Wireless headphones<br>
Color: black<br>
Accessories: charging cable<br>
Battery health: unknown
</td>
<td width="58%" valign="top">
<b>TO / Example listing draft</b>
<br><br>
<strong>ワイヤレスヘッドホン ブラック</strong>
<br><br>
ブラックのワイヤレスヘッドホンです。充電ケーブルが付属します。バッテリーの状態は未確認です。
<br><br>
<i>Illustrative text, not an actual model response.</i>
</td>
</tr>
</table>

## Designed for selling in Japan

**Mercari / メルカリ** · **Yahoo! Flea Market / Yahoo!フリマ** · **Rakuma / ラクマ**

Marketplace-oriented output profiles are part of the product design. The exact coverage of each profile will be verified against the published source. MeruQuick does not claim automated posting or official marketplace partnerships.

The interface is designed around Japanese, English and Spanish locales. Draft management, generation options and regeneration support give the seller a place to refine their work rather than treating the first AI response as final.

## Under the surface

MeruQuick separates the experience of creating a listing from the logic that makes it work. The landing page and navigation can evolve independently of the generator, marketplace rules, schemas and server-side AI integrations.

```mermaid
flowchart LR
    A["01 / Product photo"] --> B["02 / Structured facts"]
    B --> C["03 / Seller review"]
    C --> D["04 / Listing draft"]
    D --> E["05 / Edit or save"]
    C -. corrections .-> B
    classDef leaf fill:#0b1928,stroke:#1FD1F9,color:#f4f4f5
    class B,C,D leaf
```

**Built with** Next.js App Router, React, TypeScript, Material UI, Framer Motion, Zod and Supabase, with Gemini and OpenRouter integrations and a reported MockProvider fallback. See the [engineering handbook](docs/ENGINEERING.md) for the provider abstraction, validation pipeline, source boundaries, security considerations and full technical stack.

**191 automated tests** are reported by the development assistant. The latest execution results have not yet been independently verified. The redesign deliberately protects the existing domain and server logic.

## Technology canvas

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-111827?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=flat-square&logo=react&logoColor=white) ![Material UI](https://img.shields.io/badge/Material%20UI-007FFF?style=flat-square&logo=mui&logoColor=white) ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-8B5CF6?style=flat-square&logo=framer&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-16875D?style=flat-square&logo=supabase&logoColor=white) ![Zod](https://img.shields.io/badge/Zod-3068B7?style=flat-square&logo=zod&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-729B1B?style=flat-square&logo=vitest&logoColor=white) ![pnpm](https://img.shields.io/badge/pnpm-B7791F?style=flat-square&logo=pnpm&logoColor=white)

| Product layer | Tools | Responsibility |
|---|---|---|
| Interface | React, Material UI, Framer Motion | Responsive UI, components and transitions |
| Application | Next.js App Router, TypeScript | Routing, layouts and server handlers |
| Forms & contracts | React Hook Form, Zod | Editable inputs and runtime validation |
| Intelligence | Gemini, OpenRouter, MockProvider | Photo analysis, listing generation and simulated inference |
| Data & identity | Supabase | Authentication and draft persistence |
| Quality & tooling | Vitest, pnpm, Git / GitHub | Regression tests, dependencies and version control |

This inventory reflects the documented local build; dependency versions and language percentages await source publication.

## Architecture / Four independent layers

```mermaid
flowchart TB
  subgraph P["01 · Experience"]
    UI["Landing / Generator / Drafts"]
    LANG["JA · EN · ES"]
  end
  subgraph F["02 · Product logic"]
    GEN["Analyze / Generate / Regenerate"]
    RULES["Marketplace profiles"]
  end
  subgraph S["03 · Server boundary"]
    API["Next.js route handlers"]
    VAL["Zod contracts"]
    FACTORY["AI provider factory"]
  end
  subgraph D["04 · External services"]
    G["Gemini"]
    O["OpenRouter"]
    M["MockProvider"]
    DB["Supabase"]
  end
  UI --> GEN --> API --> VAL --> FACTORY
  LANG --> UI
  RULES --> VAL
  FACTORY --> G & O & M
  UI --> DB
  classDef accent fill:#0b1928,stroke:#1fd1f9,color:#f4f4f5
  class UI,GEN,VAL,FACTORY accent
```

### Two-stage intelligence

```mermaid
sequenceDiagram
  actor Seller
  participant Studio
  participant Server
  participant AI
  Seller->>Studio: Upload item photos
  Studio->>Server: Analyze
  Server->>AI: Validated image request
  AI-->>Server: Structured attributes
  Server-->>Studio: Validated facts
  Seller->>Studio: Review and correct
  Studio->>Server: Generate marketplace draft
  Server->>AI: Confirmed facts + profile
  AI-->>Server: Listing content
  Server-->>Studio: Editable title and description
  Seller->>Studio: Save or copy
```

### Engineering choices

- **Human-in-the-loop:** separate inferred attributes from confirmed facts.
- **Provider independence:** route inference through a common contract and use a mock for offline testing where configured.
- **Protected domain:** preserve generator, schemas, marketplace rules and server logic while redesigning the interface.
- **Server boundary:** keep provider secrets out of client bundles and Git; verify access controls and usage limits before production.

## Application map

| Route | Purpose |
|---|---|
| `/` | Product landing |
| `/generator` | Photo analysis and listing creation |
| `/drafts` | Saved work |
| `/account` · `/plan` | Account and plan experience |
| `/login` · `/signup` | Identity entry points |

## Verification and release

| Check | Evidence |
|---|---|
| Automated tests | 191 reported by the development assistant |
| Mock inference | Documented provider abstraction |
| Redesign | Actual landing screenshot above |
| Source, clean install, CI/CD | Pending verification |
| Live inference and production security | Pending verification |

The reported count is not a live CI result. Planned checks after publishing source:

```bash
pnpm typecheck
pnpm test
pnpm lint
```

See the [Engineering handbook](docs/ENGINEERING.md) for source organization, provider routing, security objectives and detailed release checks.

## Try it locally

After the application source is uploaded, the intended developer workflow is:

```bash
git clone https://github.com/Dieg0GM/MeruQuick.git
cd MeruQuick
pnpm install
pnpm dev
```

Open `http://localhost:3000` and navigate to `/generator`. The reported MockProvider fallback is intended to support exploring the interface without paid inference. Its configuration and any required Supabase setup still need verification against the released source. Real AI usage requires appropriate provider credentials; keep secrets in local server environment files, not in Git.

For the planned validation commands and architecture details, see [Engineering handbook](docs/ENGINEERING.md).

## Product development

The current release focus is the responsive SaaS landing page, application shell and preservation of the existing generator workflows. The redesigned desktop landing page is shown above. Additional generator and mobile screenshots are pending.

A hosted Vercel demo is a future option; no live deployment URL has been published. Subscription billing, production security and final release checks remain to be verified.

---

**MeruQuick** — a personal software engineering and product development project by [Dieg0GM](https://github.com/Dieg0GM).

*Independent project. Marketplace and provider names belong to their respective owners.*
