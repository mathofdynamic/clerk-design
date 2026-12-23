# Measured design rules

Measured from 55 captured pages of the reference at 1440px and 390px (computed styles, then checked pixel by pixel). "Accent" means your brand colour, whatever the reference uses. All of it is already in `assets/chamfer.css`; use this file to judge results and to build new parts that fit.

## Essence
1. Paper-grey page, near-white surfaces, edges described by shadow and not by lines.
2. Very tight, heavy headlines over very small, calm text.
3. Dark chapters that slot into the page with 45-degree cut corners.
4. Machined details: half-pixel rings, one-pixel highlights, embossed or engraved art.
5. Colour is rare: small text, dots, one button, one glow.

## Colour
| Role | Light | Dark |
|---|---|---|
| Page | #f7f7f8 | #131316 (pricing: #0a0a0b) |
| Card | #ffffff | #212126 |
| Text | #131316 | #ffffff |
| Secondary | #5e5f6e | #9394a1 |
| Muted | #747686, #9394a1 | #747686 |
| Hairline | black 6 to 10% | white 7 to 12% |
| Accent text | accent | accent lifted to lightness .70 |
| Glow | companion hue above, accent below, about 15% each after blur (24 to 32px): a haze, never a halo with an edge | same, weaker |

Raised neutrals between: #eeeef0, #e3e3e7, #d9d9de, #b7b8c2, #42434d, #2f3037.

## Type
| Role | Size/line | Weight | Tracking |
|---|---|---|---|
| Product or pricing H1 | 64/72 | 700 | -.036em, word gaps -.02em |
| Home H1 | 56/64 | 700 | -.035em |
| Split hero H1 | 48/56 | 700 | -.035em |
| Section title | 32/36 (32/40 under an eyebrow) | 600 | -.015 to -.022em |
| Number or small title | 20/26, 18/24 | 600 | -.012em |
| Hero lede | 18/28 | 400 | 0 |
| Section lede, FAQ question | 15/24 | 400, 500 | 0 |
| Cell title, link, button, nav | 13/20 to 13/24 | 500 to 530 | -.008em |
| Cell text | 13/20 | 400 | 0 |
| Caption, handle | 11/18 | 400 | 0 |
| Tag | 11/18 mono, uppercase | 500 | .1em |

Titles run 14 to 30 characters per line and are balanced. Section ledes are at most 448px wide.

## Layout
- Content 1200px (padding 32px inside 1264px). Light bento may widen to 1216px. Showcase 1106px. Chip marquee 768px. Icon feature row 892px.
- Section padding 128px, 80px for compact ones; head to content 64 to 80px.
- Hero: H1 starts about 150px under the header zone on the homepage, about 215px on product pages.
- Bento: 3 columns, 8px gaps, 260px rows; tall = 2 rows, wide = 2 columns.
- Dotted guides (1px dot, 3 to 4px pitch) mark the content edges and fade out at both ends.

## Shadows and bevels
- **White card:** `0 1px 1px /.05, 0 2px 3px /.04, 0 4px 6px /.04, 0 24px 68px /.05`. The last layer is a very wide haze.
- **Nav:** white half-pixel inner line, grey half-pixel outer ring at 15%, then the same three small layers. Fill #f8f8f8 at 90%, 12px radius. Pixel profile at the bottom edge: #cfcfd0, #efeff0, #f3f3f4, page.
- **Pill and active tab:** warm white top edge, cool bottom edge, contact shadow under 1px, then 12/24 and 32/64 hazes. 44px high (tab 46px).
- **Showcase tray:** #ececed to #e2e4e8, 32px radius, inner line at the top; stage inside 5px, 27px radius.
- **Beveled button:** half-pixel ring in a darker shade of its own colour; first row is the lightest (white about 20%); then white 10% fading to 0; plus a 7.5% white sheen that steps off between 46% and 54% of the height. Dark version runs #5d5e68 to #42434d; accent version from accent + 13% white to the pure accent.
- **Form button (inside product cards):** no step, #43444a to #303138, one-pixel darker line at the bottom.
- **Dark cell:** one-pixel inset white at 3% all round, plus one more on top.
- **Voice card:** half-pixel ring 10%, two small negative-spread shadows, and a 24px inner white bloom.
- **Icon box:** 32px, 6px radius, white, `0 2px 2px -1px /.15` plus half-pixel ring.

## Joins between chapters
44px deep, 45 degrees, 8px rounded corners, starting at the content edge (x=120 at 1440) and flat across the middle. `.rise` pushes the new section up into the old one; `.dip` lets the old one hang down.

## Decoration
- **Embossed traces** (light heroes): mirrored line art, one grey line at 7% with a white line 1px below-right, small raised chips. On dark grounds only a few large plates and lines remain, no pulses. Large plates sit at the outer edges, fine runs inside them, and nothing with a shape sits behind the headline. One raised slab with an 80px medallion may hang from the nav.
- **Engraved kit** (dark cells): objects two shades above the cell, cut into a darker 4px rim, icons darker than their plate.
- **Wires:** one-pixel lines, 45-degree bends in dark art, rounded bends in light art.
- **Glow:** companion hue at the top, accent at the bottom, behind one object.

- **Line art and text:** art fades out behind headlines and the nav. In a split hero it lives only on the picture side.
- **Form controls:** selects carry a thin grey double chevron; submit buttons have one smooth fade without the step.

## Motion
Buttons and links 300ms `cubic-bezier(.4,.36,0,1)`; link arrow slides 3px; tabs 150 to 200ms; chip marquee 100s per loop, pauses never needed. Everything stops under reduced motion.

## Responsive (390px)
Gutters 24px. Nav 8px from the edges with sign-in, action and a two-line menu. Headlines 30/34 at 600. Homepage hero turns left-aligned; section heads stay as they were. Showcase tabs become 2 by 2. Bentos, plans and ledgers stack; tables scroll in their own box. Joins keep the 45-degree cut.
