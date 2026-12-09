# Lighthouse Audit

Generated 2026-07-31T17:31:12.112Z by `scripts/ai-benchmark/lighthouse.ts`.

Targets:

| URL | Form factor | Perf | A11y | BP | SEO | LCP (ms) | CLS | TBT (ms) | FCP (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| http://localhost:3300/ | desktop | 100 | 96 | 100 | 100 | 651 | 0.000 | 0 | 274 |
| http://localhost:3300/ | mobile | 91 | 96 | 100 | 100 | 3459 | 0.000 | 17 | 981 |
| http://localhost:3300/generator | desktop | 100 | 96 | 100 | 100 | 735 | 0.000 | 0 | 249 |
| http://localhost:3300/generator | mobile | 90 | 96 | 100 | 100 | 3610 | 0.000 | 69 | 938 |

## Failing audits (score < 1.0)

### http://localhost:3300/ (desktop)

| Audit | Score | Display |
|---|---|---|
| `largest-contentful-paint` — Largest Contentful Paint | ✓ | 0.7 s |
| `color-contrast` — Background and foreground colors do not have a sufficient contrast ratio. | ❌ |  |
| `label-content-name-mismatch` — Elements with visible text labels do not have matching accessible names. | ❌ |  |
| `unused-javascript` — Reduce unused JavaScript | ❌ | Est savings of 236 KiB |
| `forced-reflow-insight` — Forced reflow | ❌ |  |
| `legacy-javascript-insight` — Legacy JavaScript | ⚠️ | Est savings of 13 KiB |
| `network-dependency-tree-insight` — Network dependency tree | ❌ |  |
| `render-blocking-insight` — Render-blocking requests | ⚠️ |  |

### http://localhost:3300/ (mobile)

| Audit | Score | Display |
|---|---|---|
| `largest-contentful-paint` — Largest Contentful Paint | ⚠️ | 3.5 s |
| `max-potential-fid` — Max Potential First Input Delay | ✓ | 80 ms |
| `interactive` — Time to Interactive | ⚠️ | 3.9 s |
| `color-contrast` — Background and foreground colors do not have a sufficient contrast ratio. | ❌ |  |
| `unused-javascript` — Reduce unused JavaScript | ❌ | Est savings of 236 KiB |
| `forced-reflow-insight` — Forced reflow | ❌ |  |
| `legacy-javascript-insight` — Legacy JavaScript | ❌ | Est savings of 13 KiB |
| `network-dependency-tree-insight` — Network dependency tree | ❌ |  |
| `render-blocking-insight` — Render-blocking requests | ⚠️ |  |

### http://localhost:3300/generator (desktop)

| Audit | Score | Display |
|---|---|---|
| `largest-contentful-paint` — Largest Contentful Paint | ✓ | 0.7 s |
| `color-contrast` — Background and foreground colors do not have a sufficient contrast ratio. | ❌ |  |
| `label-content-name-mismatch` — Elements with visible text labels do not have matching accessible names. | ❌ |  |
| `unused-javascript` — Reduce unused JavaScript | ❌ | Est savings of 234 KiB |
| `network-dependency-tree-insight` — Network dependency tree | ❌ |  |
| `render-blocking-insight` — Render-blocking requests | ⚠️ |  |

### http://localhost:3300/generator (mobile)

| Audit | Score | Display |
|---|---|---|
| `largest-contentful-paint` — Largest Contentful Paint | ⚠️ | 3.6 s |
| `total-blocking-time` — Total Blocking Time | ✓ | 70 ms |
| `max-potential-fid` — Max Potential First Input Delay | ✓ | 80 ms |
| `interactive` — Time to Interactive | ⚠️ | 4.8 s |
| `color-contrast` — Background and foreground colors do not have a sufficient contrast ratio. | ❌ |  |
| `label-content-name-mismatch` — Elements with visible text labels do not have matching accessible names. | ❌ |  |
| `unused-javascript` — Reduce unused JavaScript | ❌ | Est savings of 234 KiB |
| `forced-reflow-insight` — Forced reflow | ❌ |  |
| `legacy-javascript-insight` — Legacy JavaScript | ❌ | Est savings of 13 KiB |
| `network-dependency-tree-insight` — Network dependency tree | ❌ |  |
| `render-blocking-insight` — Render-blocking requests | ⚠️ |  |

