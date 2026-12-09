# MeruQuick

![MeruQuick — Japanese SaaS landing page and AI listing studio](docs/assets/meruquick-hero.png)

*Actual screenshot of the redesigned landing page (Japanese locale); the embedded studio preview illustrates the product workflow.*

**Less time writing listings. More time selling.**

MeruQuick is an AI-assisted workspace designed for the Japanese resale market. Start with a product photo, review the details extracted by AI, and turn them into an editable listing for your preferred marketplace.

[Explore the experience](#the-experience) · [Try locally](#try-it-locally) · [Engineering handbook](docs/ENGINEERING.md)

> **Development preview** — The redesigned application is being prepared for source publication. The cover shows the redesigned local landing page. Example listing content is illustrative.

## The experience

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
