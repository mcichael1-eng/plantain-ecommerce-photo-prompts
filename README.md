# Plantain E-Commerce Photo Prompts

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Structured, parameterized AI product photography prompt templates in JSON (`{{PRODUCT}}` placeholder grammar) plus a zero-dependency Node.js CLI/module to batch-render prompts for **ChatGPT (GPT-4o / ImageGen)**, **Google Gemini**, **Midjourney**, and **FLUX**.

Extracted as a developer-friendly open starter pack from the full 3,125-scene interactive library at **[Plantain Prompts](https://plantainprompts.com/)** (free, commercial-use, no sign-up).

## Why Parameterized Scene Prompts?

Most image-prompt lists hard-code a single object (e.g., a perfume bottle or sneaker), causing proportions, camera distance, and shadow physics to break when you substitute a different SKU. Every scene in this dataset is authored around a neutral, hand-sized stand-in geometry with explicit constraints for:

- **Contact & grounding** (continuous surface, clear margin, natural contact shadow)
- **Unbranded negative-space framing** (no stray text, labels, or competing props)
- **Optical & lighting cues** (lens focal feel, specular rolloff, directional light temperature)
- **Drop-in `{{PRODUCT}}` token** for programmatic catalog batching

## Quick Start

```bash
# Render 3 sample scenes for your product
node src/swap.mjs "a brushed stainless steel French press" --list 3

# Render a specific scene ID
node src/swap.mjs "a matte terracotta ceramic vase" --id graphic-engagement-pearl-room
```

Or import directly in Node.js (ESM, zero dependencies):

```js
import { loadTemplates, renderPrompt } from "./src/swap.mjs";

const [first] = loadTemplates();
console.log(renderPrompt(first.template, "a minimalist sage green canvas tote bag"));
```

## Included Sample Scenes (29 JSON Templates)

| Scene | Template ID | Prompt Excerpt |
|---|---|---|
| [Graphic Engagement Pearl Room](https://plantainprompts.com/p/graphic-engagement-pearl-room/) | `graphic-engagement-pearl-room` | {{PRODUCT}} rests directly on a full pearl-gray marble dining table for an engagement gathering, in the foreground ... |
| [Overcast Cedar Spa Rest Chair](https://plantainprompts.com/p/overcast-cedar-spa-rest-chair/) | `overcast-cedar-spa-rest-chair` | {{PRODUCT}} rests directly on the full woven cotton seat of a spa lounge chair, centered with a generous clear marg... |
| [Graphic Leather Stitching Loft](https://plantainprompts.com/p/graphic-leather-stitching-loft/) | `graphic-leather-stitching-loft` | {{PRODUCT}} rests directly on a full natural cork worktable, in the foreground with an open view behind, with plain... |
| [Graphic Library Tea Alcove](https://plantainprompts.com/p/graphic-library-tea-alcove/) | `graphic-library-tea-alcove` | {{PRODUCT}} rests directly on a full sage-painted cafe table, right of center with clear space to the left, with ta... |
| [Graphic Copper Bath Dressing Room](https://plantainprompts.com/p/graphic-copper-bath-dressing-room/) | `graphic-copper-bath-dressing-room` | {{PRODUCT}} rests directly on a full copper-clad bathroom counter, centered with a generous clear margin, with a la... |
| [Overcast Rainy Brick Bistro](https://plantainprompts.com/p/overcast-rainy-brick-bistro/) | `overcast-rainy-brick-bistro` | {{PRODUCT}} rests directly on a full red brick window ledge built into a cafe, right of center with clear space to ... |
| [Dappled Alpine Breakfast Window](https://plantainprompts.com/p/dappled-alpine-breakfast-window/) | `dappled-alpine-breakfast-window` | {{PRODUCT}} rests directly on the full ash dining table in a mountain lodge, left of center with clear space to the... |
| [Airy Blue Wedding Reception](https://plantainprompts.com/p/airy-blue-wedding-reception/) | `airy-blue-wedding-reception` | {{PRODUCT}} rests directly on a full powder blue tablecloth on a wedding reception table, centered with a wide clea... |
| [Graphic Weaving Workshop](https://plantainprompts.com/p/graphic-weaving-workshop/) | `graphic-weaving-workshop` | {{PRODUCT}} rests directly on a full whitewashed pine worktable, near the foreground with an open view behind it, w... |
| [Neon Airport Waiting Bench](https://plantainprompts.com/p/neon-airport-waiting-bench/) | `neon-airport-waiting-bench` | {{PRODUCT}} rests directly on the entire tan leather seat of a terminal bench, near the foreground with an open vie... |

See [`prompts/product-photography-templates.json`](prompts/product-photography-templates.json) for all 29 structured templates, or browse and live-preview all **3,125 tested visual scenes** with instant browser-wide product swapping at **[plantainprompts.com](https://plantainprompts.com/)**.

## Useful Catalog Hubs on Plantain Prompts

- [All 3,125 Product Photography Prompts](https://plantainprompts.com/browse/)
- [ChatGPT Product Photo Prompts](https://plantainprompts.com/chatgpt-product-photo-prompts/)
- [Full Prompt Index & Visual Swapper](https://plantainprompts.com/)

## License

MIT — free for personal, agency, and commercial ecommerce catalogs (Shopify, Etsy, Amazon, social ads).
