# clerk-design

A design-direction skill for AI coding agents (Claude Code and others that read `SKILL.md`). It makes landing pages and product dashboards in a style modeled on **Clerk** for **any brand and product**: soft grey pages, tight bold headlines, four-layer shadows, small beveled buttons, dark chapters with 45-degree cut corners, engraved monochrome art and one quiet accent. It does not copy Clerk's content or brand.

Two modes: **marketing** for public pages, and **dashboard** for screens inside a product (white panels in pale trays, grey sidebar with nested menus, roomy tables, calm forms; light theme only).

## Examples
Built by fresh agents that had only this skill and a one-paragraph brief, for three unrelated brands:

| Physiotherapy clinic | Money app for couples | Sawmill |
|---|---|---|
| ![Physiotherapy clinic](examples/clinic.jpg) | ![Money app for couples](examples/money.jpg) | ![Sawmill](examples/timber.jpg) |

The HTML of each example is in [`examples/`](examples/). All three brands are invented.

## How well does it match?
Blind visual judges compared pages built with this skill against Clerk's real pages, ignoring brand and wording.
Final score: **92.1 / 100 raw, 99.5 calibrated** (two of the site's own product pages score 92.5 against each other; the target was 90 raw or 95 calibrated). The three examples scored 89.2, 90.9 and 89.3 (target 85); the clinic is a rebuild after a first version scored 84.0. Small fixes were made after the scored rounds and are listed in the verification. Method, controls, every round and known gaps: [VERIFICATION.md](VERIFICATION.md).

## Install
```bash
git clone https://github.com/mathofdynamic/clerk-design ~/.claude/skills/clerk-design
```
Then ask for a page, for example: "Build a landing page for a dental clinic called Brightsmile, teal accent, using clerk-design."

## What adapts and what stays
| Changes per brand | Stays (the direction) |
|---|---|
| Accent and companion glow, logo, every word | Grey and near-black grounds, no coloured sections |
| Section choice and order (seven orders to pick from) | 1200px content width, floating 42px nav, 8px bento gaps |
| Icons, pictures, photos, showcase contents | Geist, tight bold headlines, 13 and 15px text |
| Background art: circuit, floor plan or contour lines | Four-layer shadows, half-pixel rings, stepped button bevel |
| Hero action: capsule, two buttons or a form | 45-degree joins between light and dark chapters |

## Contents
- `SKILL.md`: brand brief, workflow, section orders, rules, checklist
- `assets/`: `chamfer.css`, `chamfer.js` and four page templates (home, product, pricing, contact)
- `references/`: measured design rules and section patterns
- `scripts/build.py`: inlines the assets into a page

Pages load Geist and Geist Mono from Google Fonts.

## Disclaimer
Not affiliated with or endorsed by Clerk. This skill describes a visual direction in original code; it contains no Clerk logos, copy, images or proprietary fonts. Use it to make your own brand look great, not to imitate Clerk.

License: MIT.
