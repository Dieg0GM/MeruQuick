# AI Cost & Latency Benchmark

> Generated 2026-07-31T14:23:09.690Z by `scripts/ai-benchmark/index.ts`.

Scope: 1, 3, 5 and 8 images × each provider/model in the matrix.
Each row reports one full publication (1 analyze + 1 generate).

## Summary

- Total combinations run: 16
- Succeeded: 10
- Failed: 6
- Total cost (successful only): ¥0.00 (≈ $0.000 USD)
- Total wall-clock latency (sum, successful only): 345.8 s

## Average cost per publication by provider/model

| Provider | Model | Runs | Avg latency (ms) | Avg cost (¥) | Min cost (¥) | Max cost (¥) |
|---|---|---|---|---|---|---|
| gemini | `gemini-flash-latest` | 4 | 17839 | 0.000 | 0.000 | 0.000 |
| openrouter | `google` | 4 | 45095 | 0.000 | 0.000 | 0.000 |
| openrouter | `openrouter` | 2 | 47039 | 0.000 | 0.000 | 0.000 |

## Per-stage results

| Provider | Model | N | Stage | Latency (ms) | In tokens | Out tokens | Cost (¥) | Zod |
|---|---|---|---|---|---|---|---|---|
| gemini | `gemini-flash-latest` | 1 | analyze | 8647 | 1833 | 254 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 1 | generate | 6644 | 726 | 184 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 3 | analyze | 13140 | 4011 | 294 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 3 | generate | 5154 | 765 | 239 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 5 | analyze | 9219 | 6189 | 303 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 5 | generate | 6578 | 775 | 207 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 8 | analyze | 13236 | 9456 | 282 | 0.000 | ✓ |
| gemini | `gemini-flash-latest` | 8 | generate | 8738 | 754 | 216 | 0.000 | ✓ |
| openrouter | `openrouter/free` | 1 | analyze | 17575 | 1094 | 253 | 0.000 | ✓ |
| openrouter | `openrouter/free` | 1 | generate | 32179 | 867 | 777 | 0.000 | ✓ |
| openrouter | `openrouter/free` | 3 | analyze | 18974 | 1658 | 256 | 0.000 | ✓ |
| openrouter | `openrouter/free` | 3 | generate | 25349 | 862 | 917 | 0.000 | ✓ |
| openrouter | `openrouter/free` | 5 | analyze | 18379 | 0 | 0 | 0.000 | ✗ (OpenRouterProvider(analyze) [OpenRouterP) |
| openrouter | `openrouter/free` | 5 | generate | 0 | 0 | 0 | 0.000 | ✗ (skipped: analyze failed) |
| openrouter | `openrouter/free` | 8 | analyze | 340 | 0 | 0 | 0.000 | ✗ (OpenRouterProvider(analyze) HTTP 429: {") |
| openrouter | `openrouter/free` | 8 | generate | 0 | 0 | 0 | 0.000 | ✗ (skipped: analyze failed) |
| openrouter | `google/gemma-4-31b-it:free` | 1 | analyze | 280 | 0 | 0 | 0.000 | ✗ (OpenRouterProvider(analyze) HTTP 429: {") |
| openrouter | `google/gemma-4-31b-it:free` | 1 | generate | 0 | 0 | 0 | 0.000 | ✗ (skipped: analyze failed) |
| openrouter | `google/gemma-4-31b-it:free` | 3 | analyze | 287 | 0 | 0 | 0.000 | ✗ (OpenRouterProvider(analyze) HTTP 429: {") |
| openrouter | `google/gemma-4-31b-it:free` | 3 | generate | 0 | 0 | 0 | 0.000 | ✗ (skipped: analyze failed) |
| openrouter | `google/gemma-4-31b-it:free` | 5 | analyze | 292 | 0 | 0 | 0.000 | ✗ (OpenRouterProvider(analyze) HTTP 429: {") |
| openrouter | `google/gemma-4-31b-it:free` | 5 | generate | 0 | 0 | 0 | 0.000 | ✗ (skipped: analyze failed) |
| openrouter | `google/gemma-4-31b-it:free` | 8 | analyze | 164 | 0 | 0 | 0.000 | ✗ (OpenRouterProvider(analyze) HTTP 429: {") |
| openrouter | `google/gemma-4-31b-it:free` | 8 | generate | 0 | 0 | 0 | 0.000 | ✗ (skipped: analyze failed) |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 1 | analyze | 23402 | 1094 | 243 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 1 | generate | 5457 | 782 | 214 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 3 | analyze | 15273 | 1658 | 257 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 3 | generate | 23124 | 796 | 202 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 5 | analyze | 26240 | 2222 | 247 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 5 | generate | 35311 | 786 | 230 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 8 | analyze | 36359 | 3068 | 264 | 0.000 | ✓ |
| openrouter | `google/gemma-4-26b-a4b-it:free` | 8 | generate | 15212 | 803 | 197 | 0.000 | ✓ |

## Failures

- **openrouter/openrouter/free × 5imgs**: OpenRouterProvider(analyze) [OpenRouterProvider(analyze)] AI response was not valid JSON. (raw was 0 chars)
- **openrouter/openrouter/free × 8imgs**: OpenRouterProvider(analyze) HTTP 429: {"error":{"message":"Provider returned error","code":429,"metadata":{"raw":"google/gemma-4-31b-it:free is temporarily rate-limited upstream. Please retry shortly, or add your own key to accumulate your rate limits: https://openrouter.ai/settings/integrations","provider_name":"Google AI Studio","is_byok":false,"provider_error_code":"429","limit_source":"upstream_provider_shared_pool","remedy_hint":"Retry shortly, add your own provider key (https://openrouter.ai/settings/integrations), or route to
- **openrouter/google/gemma-4-31b-it:free × 1imgs**: OpenRouterProvider(analyze) HTTP 429: {"error":{"message":"Provider returned error","code":429,"metadata":{"raw":"google/gemma-4-31b-it:free is temporarily rate-limited upstream. Please retry shortly, or add your own key to accumulate your rate limits: https://openrouter.ai/settings/integrations","provider_name":"Google AI Studio","is_byok":false,"provider_error_code":"429","limit_source":"upstream_provider_shared_pool","remedy_hint":"Retry shortly, add your own provider key (https://openrouter.ai/settings/integrations), or route to
- **openrouter/google/gemma-4-31b-it:free × 3imgs**: OpenRouterProvider(analyze) HTTP 429: {"error":{"message":"Provider returned error","code":429,"metadata":{"raw":"google/gemma-4-31b-it:free is temporarily rate-limited upstream. Please retry shortly, or add your own key to accumulate your rate limits: https://openrouter.ai/settings/integrations","provider_name":"Google AI Studio","is_byok":false,"provider_error_code":"429","limit_source":"upstream_provider_shared_pool","remedy_hint":"Retry shortly, add your own provider key (https://openrouter.ai/settings/integrations), or route to
- **openrouter/google/gemma-4-31b-it:free × 5imgs**: OpenRouterProvider(analyze) HTTP 429: {"error":{"message":"Provider returned error","code":429,"metadata":{"raw":"google/gemma-4-31b-it:free is temporarily rate-limited upstream. Please retry shortly, or add your own key to accumulate your rate limits: https://openrouter.ai/settings/integrations","provider_name":"Google AI Studio","is_byok":false,"provider_error_code":"429","limit_source":"upstream_provider_shared_pool","remedy_hint":"Retry shortly, add your own provider key (https://openrouter.ai/settings/integrations), or route to
- **openrouter/google/gemma-4-31b-it:free × 8imgs**: OpenRouterProvider(analyze) HTTP 429: {"error":{"message":"Provider returned error","code":429,"metadata":{"raw":"google/gemma-4-31b-it:free is temporarily rate-limited upstream. Please retry shortly, or add your own key to accumulate your rate limits: https://openrouter.ai/settings/integrations","provider_name":"Google AI Studio","is_byok":false,"provider_error_code":"429","limit_source":"upstream_provider_shared_pool","remedy_hint":"Retry shortly, add your own provider key (https://openrouter.ai/settings/integrations), or route to

## How to reproduce

```bash
pnpm benchmark:fixtures   # only the first time
pnpm benchmark            # full matrix
```

Matrix is defined in `scripts/ai-benchmark/config.ts`. Edit there to add or remove candidates.
