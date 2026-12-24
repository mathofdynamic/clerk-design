---
name: clerk-design
description: A design direction for landing pages and product dashboards, modeled on Clerk and adapted to ANY brand. Marketing mode has soft grey pages, tight bold centred headlines, a floating white nav bar, white cards with four-layer shadows, a glass action pill, small beveled buttons, near-black chapters joined to light ones by 45-degree cut corners, engraved monochrome art and one rationed accent. Dashboard mode is a light, quiet console: white panels set in pale grey trays, a grey sidebar with nested menus, roomy tables, facts columns, calm forms and the same small beveled buttons. Use when building a landing page, homepage, product, pricing, contact or booking page, or a dashboard, admin, list, record or settings screen, and no other design system is specified, when the user wants Clerk-like design, or when this skill is named. It produces the user's own brand and content in this style, never a copy of Clerk.
---

# Chamfer design direction (modeled on Clerk)

This skill gives any brand a precise, quiet, well-machined look: paper-grey surfaces, tiny type under tight bold headlines, shadows made of four thin layers, and dark chapters that slot into light ones. It borrows **how the reference designs**, never what it says. A visitor should think "this is as polished as that site", never "this is that site".

## Step 0: pick the mode
| The user wants | Mode | Read and use |
|---|---|---|
| A page that sells or explains, seen before signing in | **Marketing** | the rest of this file, `assets/chamfer.css`, `assets/chamfer.js` |
| A screen inside a logged-in product: dashboard, admin, list, record, settings, log | **Dashboard** | **`references/dashboard.md` instead of steps 1 and 2 below**, `assets/dash.css`, `assets/dash.js` |
| Both | Both | separate files; never load both stylesheets in one page |

**Dashboard mode in short:** copy the closest of `assets/template-dashboard.html` (record list and overview), `assets/template-detail.html` (one record) or `assets/template-settings.html` (forms), leave the `PASTE` markers, set `--accent` in its BRAND block, plan the navigation and screen mix for this product as `references/dashboard.md` says, rewrite every word, run `python3 <skill-dir>/scripts/build.py your-page.html`, then use the checklist at the end of that file. Everything below is marketing mode.

| Page | Start from |
|---|---|
| Homepage or campaign page | `assets/template-home.html` |
| One product, service, feature, place or programme | `assets/template-product.html` |
| Prices, menus with tiers, memberships | `assets/template-pricing.html` |
| Contact, booking, quote, waitlist, application | `assets/template-contact.html` |

## Step 1: brand brief (write it down first)
- **Brand:** name, simple mark plus wordmark, **one accent colour** set in the BRAND block (`--accent`, and `--accent-ink` for text on it). It should be saturated and mid-dark so white text reads on it. For a light accent (yellow, lime) set `--accent-ink: #131316`.
- `--accent-2` is the companion glow, derived 38 degrees along the hue wheel in current browsers (the plain cyan mix in the CSS is only a fallback), with `--accent-2-deep` as its mid tone. Look at the result: if it reads as a second brand colour, set **both** by hand, to a light and mid cyan for blue, violet and pink brands, or to pale tints of the accent for green, olive and brown ones. Reds turn towards rose, not orange.
- **Audience and their questions:** write the 5 to 8 questions a visitor has, in the order they have them. This list decides your section order.
- **Voice:** short plain statements, headlines of 4 to 9 words with no full stop, sentences under 20 words, real numbers.
- **Background art:** `circuit` for devices, software and logistics, `plan` for buildings, places and trades, `contour` for food, health, land and outdoors. On dark heroes use `circuit` or `plan` only: contours read as noise there.
- **Real navigation, actions, prices and footer groups.**

## Step 2: build
1. Copy the closest template to your output file. Leave the `PASTE` markers alone. Set the BRAND block.
2. **Choose the section order from the visitor's questions**, using the orders below or your own. Do not keep the template's order by default: it is one example. Take extra sections from the other templates or `references/sections.md`; they all share one stylesheet.
3. **Rewrite every word, icon, name and number.** Nothing from the made-up Lanewise brand may remain, and no headline may be a light rewording of a template headline.
4. Draw pictures that explain **this** product (see Imagery).
5. `python3 <skill-dir>/scripts/build.py your-page.html` puts the CSS and JS in the page. Without a shell, paste both files in place of the markers.
6. Run the checklist.

## Section orders
Each line is a complete page. Pick by what your visitor doubts first.
- **"What is it?" (new kind of product):** hero + showcase → side-by-side steps → light bento → dark bento → FAQ → closing card
- **"Can I trust it?" (health, money, safety):** hero + proof → voices → dark bento on safeguards → side-by-side → FAQ → closing card
- **"Is it for people like me?" (local or community):** split hero with picture → fact strip → two-sided rails → arc → light bento → voices → contact card
- **"Does it do everything?" (broad platform):** hero + proof + showcase → light bento → phrases marquee → dark bento → rails or window → voices → FAQ
- **One product or service:** product hero with art and medallion → fact strip directly under it → side-by-side → arc or centred idea → rails → window → dark bento → voices or FAQ on the same dark ground → dark footer
- **Pricing:** pricing hero with plans → ledger of extras → one special offer panel → comparison → FAQ → footer. Stay on one ground: if the hero is dark, everything down to the footer is dark
- **Contact or booking:** form card on guides → closing card or fact strip → footer

Rhythm rule for any order: light pages carry **one or two dark chapters**. Product pages use plain `.sec.line` hairlines between light sections, go dark once near the end and stay dark through the footer; the 45-degree joins belong mostly to homepages and to the join before a comparison table. Never put two bentos next to each other. Light sections on homepages and campaign pages are separated by space alone; full-width hairlines belong to product pages (the CSS does this by itself). Change alignment (centred, left, split) at least every second section.

## What changes, what stays
**Changes per brand:** accent, logo, all words, icons, section order and count, background art, showcase contents, cell pictures, photos, whether the hero action is a pill or two buttons, light or dark pricing.

**Never changes:**
1. Page `#f7f7f8`, ink `#131316`, secondary text `#5e5f6e`; dark ground `#131316`, dark cards `#212126`. No tinted or coloured section backgrounds.
2. 1200px content width (1264px with gutters), nav 1228px wide and 42px high, floating 8px from the top.
3. Geist for text, Geist Mono for codes, readouts and small uppercase tags. Headlines 700 at -0.035em; section titles 32/36 at 600; almost everything else 13px or 15px.
4. Cards: 16px radius, 8px gaps in bentos, 24px padding, the four-layer `--card-shadow`. No visible borders on light cards.
5. Neutral first: the hero action is the glass `.pill` by default (with an input, or `.pill.fit` with bubbles and one word group), or a dark `.btn` with a white `.btn` when there are two real choices. Use `.btn.accent` for one action per page (the recommended plan and its table column, the form, or the closing card). Buttons 30px high, 6px radius, beveled (ring, top highlight, stepped sheen). The pill is only for the hero action.
6. Light and dark chapters meet through `.rise` or `.dip` (add `wide` between two dark grounds). The one exception is the dark close of a product page: `.sec.dark.flow`, a straight edge with a charcoal fade.
7. Accent only in: the logo, one hero bubble, an eyebrow on at most two homepage sections, the active dot, one accent button, the icon of an active row, a soft glow behind one picture, chart bars and small status chips inside product cards. Never as a filled block.
8. Pages end quietly. Homepages close with voices or the FAQ, or one `.ctacard`. Product pages put the last action as a `.softpill` or small button in the left column of the dark voices section, then go straight to the footer.

## Imagery
Every picture explains the sentence next to it. In dark cells use the engraved kit (`.dial .read .trail .slots .plate .unit .node .cone .wire`): monochrome, faint, and only one idea per cell. In light cells use real little interfaces, portraits in tiles, connector lines, dashed frames. In stages show one sharp object in front of faded neighbours.
- **Software:** its own interface as `.ui` cards.
- **Local business, food, travel, care:** real photos inside the same frames (`.stage`, `.cell .art`, `.tiles .on`, 8 to 12px radius). Without photos draw the menu, floor plan, timetable, route or label as a `.ui` card. That is more useful than decoration.
- **Portraits:** real photos if you have them; otherwise `data-face="1..12"` draws a simple one. Never invent real people's faces or quotes for a live site: mark sample quotes for replacement.
- Icons come from `data-i` (see the list in `assets/chamfer.js`), 1.25 stroke, never emoji or text glyphs.

## Restraint
- No gradient text, no coloured section bands, no large drop shadows, no glass panels other than the nav and the pill, no pill-shaped buttons elsewhere.
- No more than one glow per section. No accent-coloured card in a grid.
- No headline over two lines at desktop, no third font, no icon in a coloured circle.
- The grey tabbed tray (`.showcase`) belongs on homepages. On a product page show the product on the page itself with `.setting` or `.window`.
- No generic three-card "features" row: use a bento, a fact strip or icon features without cards.
- No numbers, prices, features, quotes or customer names that the brief does not support. **No real quotes?** Skip `.voices` and use a window, rails or the closing card. **No prices for extras?** Say how to ask, and drop the second column.
- Do not clone the reference: none of its slogans, names, logos or customers, and no locks, logins or code unless the product needs them.

## Checklist
- [ ] Brief written; section order chosen from the visitor's questions and different from the template.
- [ ] One accent in the BRAND block; build script run; no `PASTE` left.
- [ ] No Lanewise or pool content left; no reference names; no template headline reworded.
- [ ] Hero: headline on two balanced lines, one supporting line, one action (pill, or dark button plus white button; on pricing pages the plans are the action).
- [ ] A `.showcase` stage has a `.minitabs` switch at the bottom when there is a true second choice (who is looking, which size, which branch).
- [ ] Every tab, step and menu does something; controls that do nothing are deleted.
- [ ] Homepage: two to four sections carry an eyebrow or a `.more` link under the lede. Product pages: no eyebrows, start each section at its title.
- [ ] Dark bento has 6 to 11 cells on a homepage; tall cells are filled to the bottom (`.trail`, `.plate`, a portrait), not half empty.
- [ ] Every section title is 32px; body is 13 or 15px; nothing in between was invented.
- [ ] Every dark cell has its own picture with about 160px of height; no empty cell; bento rows close flush.
- [ ] A `.rise` section has 44px extra bottom padding in the section before it; no light strip or gap at the join.
- [ ] Voices columns run past the top and bottom fade (3 to 4 cards each, quotes of 2 to 5 lines at 13px). Only short quotes? Add `short` to `.voices` so nothing is cropped.
- [ ] Accent appears in no more than the seven places above.
- [ ] Screenshots at 1440 and 390: no sideways scroll, no clipped text, no overlap.
